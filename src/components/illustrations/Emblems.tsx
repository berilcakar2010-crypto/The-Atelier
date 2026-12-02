/**
 * Original engraving-style emblems. Drawn as SVG so they scale, stay crisp
 * and use the palette. The "rough" filter gives the slightly irregular
 * hand-inked contour of 19th-century scientific plates.
 */
import type { EmblemKey } from '../../domain/types';

const INK = '#292723';
const BURG = '#74313D';

interface P {
  size?: number;
  className?: string;
  title?: string;
}

function Svg({ vb, size = 120, className, title, children }: P & { vb: string; children: React.ReactNode }) {
  const [, , w, h] = vb.split(' ').map(Number);
  return (
    <svg
      viewBox={vb}
      width={size}
      height={(size * h) / w}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  );
}

export function Atom(p: P) {
  const orbits = [90, 30, -30];
  const electrons = [
    { rot: 90, t: 0.85 },
    { rot: 30, t: 3.6 },
    { rot: -30, t: 5.4 },
    { rot: -30, t: 2.2 },
  ];
  const pos = (rot: number, t: number) => {
    const rx = 88;
    const ry = 27;
    const x = rx * Math.cos(t);
    const y = ry * Math.sin(t);
    const a = (rot * Math.PI) / 180;
    return [100 + x * Math.cos(a) - y * Math.sin(a), 100 + x * Math.sin(a) + y * Math.cos(a)];
  };
  return (
    <Svg vb="0 0 200 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round">
        {orbits.map((r) => (
          <g key={r} transform={`rotate(${r} 100 100)`}>
            <ellipse cx="100" cy="100" rx="88" ry="27" strokeWidth="2.6" />
            <ellipse cx="100.8" cy="99.4" rx="87" ry="26.2" strokeWidth="0.9" opacity="0.7" />
          </g>
        ))}
        <circle cx="100" cy="100" r="25" fill="url(#crosshatch)" strokeWidth="2.4" />
        <path d="M84 92 q10 -14 26 -6" strokeWidth="1" opacity="0.6" />
        <path d="M88 116 q14 8 26 -6" stroke={BURG} strokeWidth="1.4" />
        {electrons.map((e, i) => {
          const [x, y] = pos(e.rot, e.t);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="url(#hatch-fine)" strokeWidth="2" />
              <circle cx={x - 2} cy={y - 2} r="1.6" fill="#F2EBDD" stroke="none" />
            </g>
          );
        })}
      </g>
    </Svg>
  );
}

export function Flasks(p: P) {
  return (
    <Svg vb="0 0 230 200" {...p}>
      <defs>
        <clipPath id="clip-rb">
          <path d="M40 18 L40 95 A44 44 0 1 0 60 95 L60 18 Z" />
        </clipPath>
        <clipPath id="clip-er">
          <path d="M108 40 L108 90 L74 178 Q72 186 79 186 L156 186 Q163 186 160 178 L126 90 L126 40 Z" />
        </clipPath>
        <clipPath id="clip-cyl">
          <rect x="182" y="16" width="24" height="168" />
        </clipPath>
      </defs>
      {/* stippled cast shadow */}
      <ellipse cx="110" cy="190" rx="100" ry="7" fill="url(#stipple)" opacity="0.65" />
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinejoin="round" strokeLinecap="round">
        {/* round-bottom flask */}
        <g clipPath="url(#clip-rb)">
          <rect x="0" y="128" width="110" height="80" fill="url(#hatch)" stroke="none" />
          <path d="M8 128 Q50 122 92 128" strokeWidth="1.4" />
        </g>
        <path d="M40 18 L40 95 A44 44 0 1 0 60 95 L60 18" strokeWidth="2.6" />
        <path d="M36 14 h28 v6 h-28 z" strokeWidth="2" />
        <path d="M45 26 v56" strokeWidth="0.9" opacity="0.6" />
        <path d="M20 132 q-6 22 10 38" strokeWidth="1" opacity="0.7" />
        {/* erlenmeyer */}
        <g clipPath="url(#clip-er)">
          <rect x="60" y="136" width="120" height="60" fill="url(#hatch-light)" stroke="none" />
          <rect x="60" y="136" width="120" height="60" fill="url(#hatch)" stroke="none" opacity="0.55" />
          <path d="M70 136 L170 136" strokeWidth="1.4" />
        </g>
        <path d="M108 40 L108 90 L74 178 Q72 186 79 186 L156 186 Q163 186 160 178 L126 90 L126 40" strokeWidth="2.6" />
        <path d="M104 35 h26 v6 h-26 z" strokeWidth="2" />
        <path d="M113 48 v40 l-12 34" strokeWidth="0.9" opacity="0.6" />
        {/* graduated cylinder */}
        <g clipPath="url(#clip-cyl)">
          <rect x="180" y="92" width="30" height="100" fill="url(#hatch-fine)" stroke="none" opacity="0.8" />
        </g>
        <path d="M182 12 L182 184 M206 12 L206 184" strokeWidth="2.4" />
        <path d="M178 10 h32" strokeWidth="2.2" />
        <path d="M174 192 L178 184 L210 184 L214 192 Z" strokeWidth="2" fill="url(#hatch-light)" />
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M${i % 5 === 0 ? 196 : 199} ${28 + i * 10} H206`} strokeWidth="1.1" />
        ))}
        <path d="M182 92 Q194 96 206 92" strokeWidth="1.3" />
      </g>
    </Svg>
  );
}

export function Microscope(p: P) {
  return (
    <Svg vb="0 0 160 200" {...p}>
      <ellipse cx="80" cy="189" rx="66" ry="6" fill="url(#stipple)" opacity="0.6" />
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
        {/* base */}
        <path d="M28 186 L36 166 L124 166 L132 186 Z" fill="url(#hatch)" />
        {/* pillar & arm */}
        <path d="M98 166 L98 140 Q120 120 112 84 Q106 60 84 50" strokeWidth="2.6" />
        <path d="M106 166 L106 142 Q130 120 120 82 Q113 54 88 44" strokeWidth="2.6" />
        <path d="M100 150 q6 -20 12 -60" strokeWidth="0.9" opacity="0.6" />
        {/* stage */}
        <path d="M40 126 L108 126 L108 134 L40 134 Z" fill="url(#hatch-light)" />
        <path d="M58 122 h30" strokeWidth="1.5" />
        {/* tube */}
        <g transform="rotate(-22 70 70)">
          <rect x="58" y="22" width="24" height="78" fill="url(#hatch-light)" />
          <rect x="62" y="8" width="16" height="16" />
          <rect x="54" y="4" width="32" height="6" fill="url(#crosshatch)" />
          <path d="M60 100 l4 14 h12 l4 -14" fill="url(#hatch)" />
          <path d="M64 30 v62" strokeWidth="0.9" opacity="0.6" />
        </g>
        {/* focus knob */}
        <circle cx="112" cy="104" r="9" fill="url(#crosshatch)" />
        <circle cx="112" cy="104" r="3" fill="#F2EBDD" />
        {/* mirror */}
        <ellipse cx="74" cy="152" rx="13" ry="5" fill="url(#hatch-burgundy)" />
      </g>
    </Svg>
  );
}

export function Helix(p: P) {
  const pts = (phase: number) =>
    Array.from({ length: 61 }, (_, i) => {
      const y = 10 + i * 3;
      const x = 60 + 34 * Math.sin(i / 6 + phase);
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y}`;
    }).join(' ');
  return (
    <Svg vb="0 0 120 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round">
        {Array.from({ length: 15 }, (_, k) => {
          const i = k * 4 + 2;
          const y = 10 + i * 3;
          const x1 = 60 + 34 * Math.sin(i / 6);
          const x2 = 60 + 34 * Math.sin(i / 6 + Math.PI);
          return <path key={k} d={`M${x1} ${y} L${x2} ${y}`} strokeWidth="1.4" stroke={k % 3 === 0 ? BURG : INK} />;
        })}
        <path d={pts(0)} strokeWidth="2.8" />
        <path d={pts(Math.PI)} strokeWidth="2.8" />
        <path d={pts(0.12)} strokeWidth="0.8" opacity="0.6" />
      </g>
    </Svg>
  );
}

export function CurvePlate(p: P) {
  const f = (x: number) => 95 - 0.0002 * (x - 20) * (x - 110) * (x - 190);
  const d = Array.from({ length: 81 }, (_, i) => {
    const x = 20 + i * 2.2;
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`;
  }).join(' ');
  const x0 = 70;
  const h = 0.01;
  const m = (f(x0 + h) - f(x0 - h)) / (2 * h);
  return (
    <Svg vb="0 0 200 170" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round">
        <path d="M14 150 H194 M20 160 V10" strokeWidth="1.6" markerEnd="url(#arrow)" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${20 + i * 20} 150 v4`} strokeWidth="1" />
        ))}
        <path d={`${d} L194 150 L20 150 Z`} fill="url(#hatch-light)" stroke="none" />
        <path d={d} strokeWidth="2.6" />
        <path d={`M${x0 - 55} ${f(x0) - 55 * m} L${x0 + 60} ${f(x0) + 60 * m}`} stroke={BURG} strokeWidth="1.8" />
        <circle cx={x0} cy={f(x0)} r="4" fill={BURG} stroke={INK} strokeWidth="1.4" />
      </g>
    </Svg>
  );
}

export function BellPlate(p: P) {
  const g = (x: number) => Math.exp(-((x - 100) ** 2) / (2 * 30 ** 2));
  const d = Array.from({ length: 91 }, (_, i) => {
    const x = 10 + i * 2;
    return `${i ? 'L' : 'M'}${x} ${(150 - 120 * g(x)).toFixed(1)}`;
  }).join(' ');
  const bars = [-3, -2, -1, 0, 1, 2].map((k) => {
    const x = 100 + k * 22;
    const hgt = 120 * g(x + 11) * (0.92 + ((k * 37) % 7) / 50);
    return { x, hgt };
  });
  return (
    <Svg vb="0 0 200 165" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round">
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y={150 - b.hgt} width="22" height={b.hgt} fill={i === 3 ? 'url(#hatch-burgundy)' : 'url(#hatch-light)'} strokeWidth="1.4" />
        ))}
        <path d="M6 150 H196" strokeWidth="1.8" />
        <path d={d} strokeWidth="2.6" />
        <path d="M100 150 V26" strokeWidth="1" strokeDasharray="3 3" />
        {[70, 130].map((x) => (
          <path key={x} d={`M${x} 150 v6`} strokeWidth="1.2" />
        ))}
      </g>
    </Svg>
  );
}

export function Compass(p: P) {
  return (
    <Svg vb="0 0 160 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="80" cy="30" r="10" fill="url(#crosshatch)" />
        <path d="M80 14 v-8" />
        <path d="M74 38 L34 182 L40 182 L80 42" fill="url(#hatch-light)" />
        <path d="M86 38 L126 172 L120 174 L80 42" fill="url(#hatch-light)" />
        <path d="M126 172 l4 14" />
        <path d="M30 190 Q80 150 140 188" strokeWidth="1.2" strokeDasharray="4 4" stroke={BURG} />
      </g>
    </Svg>
  );
}

export function Book(p: P) {
  return (
    <Svg vb="0 0 200 150" {...p}>
      <ellipse cx="100" cy="140" rx="90" ry="6" fill="url(#stipple)" opacity="0.6" />
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M100 34 Q60 14 14 26 L14 126 Q60 114 100 134 Q140 114 186 126 L186 26 Q140 14 100 34 Z" />
        <path d="M100 34 V134" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} strokeWidth="1" opacity="0.8">
            <path d={`M28 ${46 + i * 11} Q58 ${40 + i * 11} 88 ${50 + i * 11}`} />
            <path d={`M112 ${50 + i * 11} Q142 ${40 + i * 11} 172 ${46 + i * 11}`} />
          </g>
        ))}
        <path d="M14 126 L14 134 Q60 122 100 142 Q140 122 186 134 L186 126" fill="url(#hatch)" />
      </g>
    </Svg>
  );
}

/** A botanical sprig: stem, veined leaves, a hatched bud and a single flower. */
export function Leaf(p: P) {
  const leafAt = (x: number, y: number, rot: number, len: number, fill: string) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 C${len * 0.25} ${-len * 0.28} ${len * 0.7} ${-len * 0.3} ${len} 0 C${len * 0.7} ${len * 0.3} ${len * 0.25} ${len * 0.28} 0 0 Z`} fill={fill} strokeWidth="2" />
      <path d={`M0 0 L${len * 0.95} 0`} strokeWidth="1.2" />
      {[0.25, 0.45, 0.65].map((t) => (
        <g key={t}>
          <path d={`M${len * t} 0 q${len * 0.08} ${-len * 0.1} ${len * 0.18} ${-len * 0.16}`} strokeWidth="0.8" />
          <path d={`M${len * t} 0 q${len * 0.08} ${len * 0.1} ${len * 0.18} ${len * 0.16}`} strokeWidth="0.8" />
        </g>
      ))}
    </g>
  );
  return (
    <Svg vb="0 0 160 200" {...p}>
      <ellipse cx="80" cy="192" rx="40" ry="4" fill="url(#stipple)" opacity="0.5" />
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 190 C78 150 86 110 80 70 C76 46 82 30 88 20" strokeWidth="2.6" />
        <path d="M83 188 C81 150 89 110 83 70" strokeWidth="0.9" opacity="0.6" />
        {leafAt(80, 160, -150, 52, 'url(#hatch-light)')}
        {leafAt(82, 130, -25, 56, 'url(#hatch-sage)')}
        {leafAt(81, 100, -160, 46, 'url(#hatch-sage)')}
        {leafAt(80, 76, -30, 40, 'url(#hatch-light)')}
        {/* flower */}
        <g transform="translate(88 20)">
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0 0 C-7 -6 -6 -17 0 -19 C6 -17 7 -6 0 0 Z" fill="url(#hatch-burgundy)" strokeWidth="1.6" />
          ))}
          <circle r="4" fill="url(#crosshatch)" strokeWidth="1.4" />
        </g>
        {/* bud */}
        <path d="M80 70 q-14 -6 -22 -22" strokeWidth="1.6" />
        <path d="M58 48 c-6 -4 -6 -12 0 -16 c6 4 6 12 0 16 Z" fill="url(#hatch)" strokeWidth="1.5" />
      </g>
    </Svg>
  );
}

/** The owl of Minerva perched on a closed book: the emblem of philosophy. */
export function Owl(p: P) {
  return (
    <Svg vb="0 0 160 200" {...p}>
      <ellipse cx="80" cy="192" rx="56" ry="4" fill="url(#stipple)" opacity="0.5" />
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {/* book */}
        <path d="M22 160 L138 160 L138 184 L22 184 Z" fill="url(#hatch-burgundy)" strokeWidth="2.2" />
        <path d="M22 166 H138 M22 172 H138" strokeWidth="0.8" opacity="0.7" />
        {/* body */}
        <path d="M80 44 C46 44 36 80 40 112 C44 140 58 158 80 160 C102 158 116 140 120 112 C124 80 114 44 80 44 Z" fill="url(#hatch-light)" strokeWidth="2.4" />
        {/* ear tufts */}
        <path d="M52 56 L44 30 L64 48 M108 56 L116 30 L96 48" strokeWidth="2.2" fill="url(#hatch)" />
        {/* facial discs */}
        <circle cx="63" cy="76" r="17" fill="#F2EBDD" strokeWidth="1.8" />
        <circle cx="97" cy="76" r="17" fill="#F2EBDD" strokeWidth="1.8" />
        <circle cx="63" cy="76" r="7" fill={INK} strokeWidth="1" />
        <circle cx="97" cy="76" r="7" fill={INK} strokeWidth="1" />
        <circle cx="65" cy="73" r="2" fill="#F2EBDD" stroke="none" />
        <circle cx="99" cy="73" r="2" fill="#F2EBDD" stroke="none" />
        {/* beak */}
        <path d="M80 86 L74 96 L80 104 L86 96 Z" fill={BURG} strokeWidth="1.4" />
        {/* breast feathers */}
        {[112, 124, 136].map((y) =>
          [62, 74, 86, 98].map((x) => <path key={`${x}-${y}`} d={`M${x - 5} ${y} q5 6 10 0`} strokeWidth="1" />),
        )}
        {/* wings */}
        <path d="M42 96 C30 120 36 146 56 156" strokeWidth="1.8" fill="url(#hatch)" />
        <path d="M118 96 C130 120 124 146 104 156" strokeWidth="1.8" fill="url(#hatch)" />
        {/* talons */}
        <path d="M68 158 v6 M74 158 v6 M86 158 v6 M92 158 v6" strokeWidth="1.6" />
      </g>
    </Svg>
  );
}


/** Computing: a small neural lattice, three layers of hatched nodes wired together. */
export function Lattice(p: P) {
  const layers = [
    [40, 70, 100, 130, 160].slice(1, 4),
    [55, 85, 115, 145],
    [70, 130],
  ];
  const xs = [40, 100, 160];
  return (
    <Svg vb="0 0 200 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeLinecap="round">
        {layers.slice(0, -1).map((col, li) =>
          col.flatMap((y1, i) =>
            layers[li + 1].map((y2, j) => <path key={`${li}-${i}-${j}`} d={`M${xs[li]} ${y1} L${xs[li + 1]} ${y2}`} strokeWidth="1" opacity="0.75" />),
          ),
        )}
        <path d={`M${xs[1]} 85 L${xs[2]} 70`} stroke={BURG} strokeWidth="2" />
        {layers.map((col, li) =>
          col.map((y, i) => <circle key={`${li}-${i}`} cx={xs[li]} cy={y} r="11" fill={li === 1 && i === 1 ? 'url(#hatch-burgundy)' : 'url(#crosshatch)'} strokeWidth="2.2" />),
        )}
        <path d="M20 182 h160" strokeWidth="1" strokeDasharray="3 5" />
        <path d="M30 176 v12 M170 176 v12" strokeWidth="1.2" />
      </g>
    </Svg>
  );
}

/** Engineering: a cog with hatched web and a small meshing pinion. */
export function Gear(p: P) {
  const cog = (cx: number, cy: number, r: number, teeth: number, depth: number) => {
    const pts: string[] = [];
    for (let i = 0; i < teeth * 4; i++) {
      const a = (i / (teeth * 4)) * Math.PI * 2;
      const rr = i % 4 === 0 || i % 4 === 1 ? r + depth : r;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    return `M${pts.join(' L')} Z`;
  };
  return (
    <Svg vb="0 0 200 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d={cog(82, 96, 52, 14, 10)} fill="url(#hatch-light)" />
        <circle cx="82" cy="96" r="30" fill="#F2EBDD" />
        <circle cx="82" cy="96" r="30" fill="url(#hatch-fine)" opacity="0.5" />
        <circle cx="82" cy="96" r="11" fill="url(#crosshatch)" />
        <path d={cog(152, 150, 22, 8, 7)} fill="url(#hatch-burgundy)" stroke={BURG} />
        <circle cx="152" cy="150" r="6" fill="#F2EBDD" />
        <path d="M20 186 h164" strokeWidth="1" strokeDasharray="3 5" />
      </g>
    </Svg>
  );
}

/** Social sciences: a balance with two hatched pans. */
export function Scales(p: P) {
  return (
    <Svg vb="0 0 200 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 30 V170" strokeWidth="3" />
        <circle cx="100" cy="26" r="6" fill="url(#crosshatch)" />
        <path d="M70 182 Q100 166 130 182 Z" fill="url(#hatch)" />
        <path d="M34 52 L166 44" strokeWidth="2.8" />
        <path d="M34 52 L18 112 M34 52 L50 112" strokeWidth="1.2" />
        <path d="M166 44 L150 100 M166 44 L182 100" strokeWidth="1.2" />
        <path d="M12 112 Q34 132 56 112 Z" fill="url(#hatch-light)" />
        <path d="M144 100 Q166 120 188 100 Z" fill="url(#hatch-burgundy)" stroke={BURG} />
      </g>
    </Svg>
  );
}

/** Languages & research: a quill resting in an inkwell. */
export function Quill(p: P) {
  return (
    <Svg vb="0 0 200 200" {...p}>
      <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 150 Q90 80 170 22 Q150 70 120 96 Q140 92 150 86 Q120 128 72 146 Z" fill="url(#hatch-light)" />
        <path d="M60 150 Q110 90 166 26" strokeWidth="1.2" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${78 + i * 10} ${128 - i * 12} l${12 - i} ${-4 + i * 0.3}`} strokeWidth="0.9" opacity="0.7" />
        ))}
        <path d="M60 150 L48 176" strokeWidth="2.6" />
        <path d="M24 160 h50 v26 q-25 8 -50 0 Z" fill="url(#crosshatch)" />
        <ellipse cx="49" cy="160" rx="25" ry="5" fill="#F2EBDD" />
        <ellipse cx="49" cy="160" rx="12" ry="2.5" fill={BURG} stroke={BURG} />
        <path d="M100 188 Q130 178 160 186 T190 182" stroke={BURG} strokeWidth="1.3" />
      </g>
    </Svg>
  );
}

export function Emblem({ kind, ...p }: P & { kind: EmblemKey }) {
  switch (kind) {
    case 'atom':
      return <Atom {...p} />;
    case 'flasks':
      return <Flasks {...p} />;
    case 'microscope':
      return <Microscope {...p} />;
    case 'helix':
      return <Helix {...p} />;
    case 'curve':
      return <CurvePlate {...p} />;
    case 'bell':
      return <BellPlate {...p} />;
    case 'compass':
      return <Compass {...p} />;
    case 'leaf':
      return <Leaf {...p} />;
    case 'owl':
      return <Owl {...p} />;
    case 'lattice':
      return <Lattice {...p} />;
    case 'gear':
      return <Gear {...p} />;
    case 'scales':
      return <Scales {...p} />;
    case 'quill':
      return <Quill {...p} />;
    default:
      return <Book {...p} />;
  }
}

export const EMBLEM_KEYS: EmblemKey[] = ['atom', 'flasks', 'microscope', 'helix', 'curve', 'bell', 'compass', 'book', 'leaf', 'owl', 'lattice', 'gear', 'scales', 'quill'];

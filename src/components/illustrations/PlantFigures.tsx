/**
 * Botanical plates in the engraving style. Every plate is drawn from the
 * structure it depicts (cell layers, tissue systems, vascular arrangements,
 * life cycles, biosynthetic routes) and labelled, so it teaches rather than
 * decorates. All original SVG; no traced or copied artwork.
 */
import type { FigureKey } from '../../domain/types';

const INK = '#292723';
const BURG = '#74313D';
const SAGE = '#858B72';
const CAMEL = '#C4A47C';

const label = { fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fill: INK, fontStyle: 'italic' as const };
const small = { fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 10.5, fill: INK };
const tiny = { fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 9, fill: INK };

/** A labelled leader line from (x1,y1) to (x2,y2) with the text at the far end. */
function Lead({ x1, y1, x2, y2, text, anchor = 'start', dy = 3.5 }: { x1: number; y1: number; x2: number; y2: number; text: string; anchor?: 'start' | 'end' | 'middle'; dy?: number }) {
  return (
    <g>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={INK} strokeWidth="0.7" fill="none" />
      <circle cx={x1} cy={y1} r="1.5" fill={INK} />
      <text x={x2 + (anchor === 'end' ? -4 : anchor === 'middle' ? 0 : 4)} y={y2 + dy} textAnchor={anchor} {...small}>
        {text}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Unit 1: cell, meristems, tissues                                    */
/* ------------------------------------------------------------------ */

function PlantCell() {
  return (
    <svg viewBox="0 0 460 300" width="560" role="img" aria-label="A plant cell with cell wall, central vacuole, chloroplasts, nucleus and plasmodesmata">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* wall and membrane */}
        <rect x="96" y="40" width="250" height="210" rx="10" strokeWidth="3.4" fill="url(#hatch-light)" />
        <rect x="104" y="48" width="234" height="194" rx="8" strokeWidth="1.6" fill="#F2EBDD" />
        {/* vacuole */}
        <rect x="134" y="78" width="176" height="134" rx="26" strokeWidth="2.2" fill="url(#stipple)" opacity="0.9" />
        {/* nucleus */}
        <circle cx="140" cy="226" r="23" strokeWidth="2.2" fill="url(#crosshatch)" />
        <circle cx="140" cy="226" r="7" strokeWidth="1.2" fill="#F2EBDD" />
        {/* chloroplasts */}
        {[
          [320, 92, 24],
          [318, 150, -8],
          [152, 62, 12],
          [296, 226, 30],
        ].map(([x, y, rot]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <ellipse rx="17" ry="9" strokeWidth="1.8" fill="url(#hatch-sage)" />
            <path d="M-11 -3 h22 M-11 1 h22 M-11 5 h22" strokeWidth="0.7" stroke={INK} opacity="0.7" />
          </g>
        ))}
        {/* mitochondrion */}
        <g transform="translate(206 236) rotate(-10)">
          <ellipse rx="15" ry="7" strokeWidth="1.6" fill="url(#hatch-fine)" />
        </g>
        {/* amyloplast with starch grains */}
        <g transform="translate(246 60)">
          <ellipse rx="18" ry="11" strokeWidth="1.8" />
          <circle cx="-6" cy="-1" r="4.4" strokeWidth="1" fill="url(#hatch)" />
          <circle cx="4" cy="3" r="3.6" strokeWidth="1" fill="url(#hatch)" />
        </g>
        {/* plasmodesmata through the left wall */}
        {[96, 150, 204].map((y) => (
          <path key={y} d={`M92 ${y} h16`} strokeWidth="2.6" stroke={BURG} />
        ))}
        <path d="M60 40 V250" strokeWidth="2.4" opacity="0.5" />
      </g>
      <Lead x1={98} y1={60} x2={16} y2={34} text="cell wall (cellulose)" />
      <Lead x1={222} y1={140} x2={372} y2={126} text="central vacuole" />
      <Lead x1={310} y1={92} x2={384} y2={64} text="chloroplast" />
      <Lead x1={140} y1={226} x2={160} y2={288} text="nucleus" />
      <Lead x1={100} y1={150} x2={14} y2={178} text="plasmodesmata" />
      <Lead x1={246} y1={60} x2={236} y2={18} text="amyloplast (starch)" anchor="middle" />
      <Lead x1={206} y1={236} x2={246} y2={286} text="mitochondrion" />
      <text x="430" y="286" {...tiny} textAnchor="end">
        neighbouring cell at left
      </text>
    </svg>
  );
}

function PlantHabit() {
  return (
    <svg viewBox="0 0 440 320" width="540" role="img" aria-label="Whole plant showing root, stem, leaf, flower and the positions of apical and lateral meristems">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* soil line */}
        <path d="M20 196 H420" strokeWidth="1.4" strokeDasharray="7 5" />
        {/* stem */}
        <path d="M200 196 C198 150 206 110 200 62" strokeWidth="3" />
        {/* leaves */}
        {[
          [200, 168, -150, 54],
          [202, 134, -28, 58],
          [200, 104, -158, 46],
        ].map(([x, y, rot, len]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d={`M0 0 C${len * 0.25} ${-len * 0.3} ${len * 0.7} ${-len * 0.3} ${len} 0 C${len * 0.7} ${len * 0.3} ${len * 0.25} ${len * 0.3} 0 0 Z`} fill="url(#hatch-sage)" strokeWidth="1.8" />
            <path d={`M0 0 L${len * 0.94} 0`} strokeWidth="1" />
          </g>
        ))}
        {/* flower at apex */}
        <g transform="translate(200 54)">
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0 0 C-7 -6 -6 -18 0 -20 C6 -18 7 -6 0 0 Z" fill="url(#hatch-burgundy)" strokeWidth="1.5" />
          ))}
          <circle r="4" fill="url(#crosshatch)" strokeWidth="1.2" />
        </g>
        {/* roots */}
        <path d="M200 196 C200 230 198 262 196 300" strokeWidth="2.6" />
        {[
          'M200 214 C178 222 162 240 150 262',
          'M200 232 C224 240 242 256 252 278',
          'M199 252 C182 262 172 280 166 300',
          'M198 268 C216 278 228 290 234 302',
        ].map((d) => (
          <path key={d} d={d} strokeWidth="1.5" />
        ))}
        {/* meristem markers */}
        <circle cx="200" cy="34" r="9" strokeWidth="2" stroke={BURG} strokeDasharray="3 2.5" />
        <circle cx="196" cy="300" r="9" strokeWidth="2" stroke={BURG} strokeDasharray="3 2.5" />
        <rect x="193" y="120" width="14" height="60" rx="6" strokeWidth="1.6" stroke={CAMEL} strokeDasharray="4 3" />
      </g>
      <Lead x1={200} y1={34} x2={262} y2={26} text="shoot apical meristem" />
      <Lead x1={196} y1={300} x2={254} y2={308} text="root apical meristem" />
      <Lead x1={207} y1={150} x2={300} y2={154} text="lateral meristems (girth)" />
      <Lead x1={166} y1={134} x2={62} y2={118} text="leaf" anchor="end" />
      <Lead x1={200} y1={54} x2={122} y2={44} text="flower" anchor="end" />
      <Lead x1={150} y1={262} x2={54} y2={268} text="lateral root" anchor="end" />
      <text x="408" y="192" {...tiny} textAnchor="end">
        soil surface
      </text>
    </svg>
  );
}

function TissueSystems() {
  const cx = 150;
  const cy = 150;
  return (
    <svg viewBox="0 0 470 310" width="570" role="img" aria-label="Young stem in cross-section with dermal, ground and vascular tissue systems, and the main cell types">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <circle cx={cx} cy={cy} r="118" strokeWidth="3" fill="#F7F2E8" />
        <circle cx={cx} cy={cy} r="110" strokeWidth="1.2" fill="url(#hatch-light)" opacity="0.5" />
        <circle cx={cx} cy={cy} r="54" strokeWidth="1.4" fill="url(#stipple)" opacity="0.5" />
        {/* vascular bundles in a ring */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          const x = cx + 78 * Math.cos(a);
          const y = cy + 78 * Math.sin(a);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>
              <path d="M-15 -13 h30 v26 h-30 Z" strokeWidth="1.6" />
              <path d="M-15 0 h30" strokeWidth="1.2" />
              <rect x="-14" y="-12" width="28" height="12" fill="url(#hatch-burgundy)" stroke="none" opacity="0.85" />
              <rect x="-14" y="1" width="28" height="11" fill="url(#hatch-camel)" stroke="none" opacity="0.9" />
            </g>
          );
        })}
      </g>
      <Lead x1={cx} y1={cy - 118} x2={cx + 96} y2={22} text="epidermis + cuticle (dermal)" />
      <Lead x1={cx - 96} y1={cy - 62} x2={18} y2={62} text="cortex: parenchyma (ground)" anchor="start" />
      <Lead x1={cx} y1={cy} x2={cx - 128} y2={244} text="pith (ground)" anchor="start" />
      <Lead x1={cx + 78} y1={cy} x2={cx + 142} y2={cy - 6} text="vascular bundle" />
      <g transform="translate(330 120)">
        <text x="0" y="-14" {...label}>
          cells in section
        </text>
        {[
          ['parenchyma', 'url(#hatch-light)', 1.4],
          ['collenchyma', 'url(#hatch-camel)', 2.6],
          ['sclerenchyma (fibre)', 'url(#hatch)', 4],
          ['xylem vessel', 'none', 1.6],
          ['sieve tube + companion', 'url(#hatch-sage)', 1.4],
        ].map(([name, fill, w], i) => (
          <g key={name as string} transform={`translate(0 ${i * 34})`}>
            <g filter="url(#rough)">
              <rect x="0" y="0" width="30" height="24" rx={name === 'xylem vessel' ? 12 : 3} fill={fill as string} stroke={INK} strokeWidth={w as number} />
              {name === 'sieve tube + companion' && <rect x="31" y="4" width="13" height="16" rx="2" fill="url(#hatch-fine)" stroke={INK} strokeWidth="1.1" />}
              {name === 'xylem vessel' && <path d="M4 12 h22" stroke={INK} strokeWidth="0.8" strokeDasharray="3 2" />}
            </g>
            <text x="54" y="16" {...small}>
              {name as string}
            </text>
          </g>
        ))}
      </g>
      <text x={cx} y="296" textAnchor="middle" {...tiny}>
        burgundy hatch = phloem · camel hatch = xylem
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Unit 2: organs                                                      */
/* ------------------------------------------------------------------ */

function RootSection() {
  const cx = 330;
  const cy = 150;
  return (
    <svg viewBox="0 0 470 300" width="570" role="img" aria-label="Root tip zones and a young eudicot root in cross-section with the Casparian strip">
      {/* zones */}
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M70 262 C44 220 44 150 70 40 C96 150 96 220 70 262 Z" strokeWidth="2.4" fill="#F7F2E8" transform="translate(0 0)" />
        <path d="M70 262 C58 250 56 236 58 226 C66 234 76 234 82 226 C84 236 82 250 70 262 Z" strokeWidth="1.6" fill="url(#hatch)" />
        <path d="M46 200 H94 M44 168 H96 M44 120 H96" strokeWidth="0.9" strokeDasharray="4 4" />
        {/* root hairs */}
        {Array.from({ length: 7 }, (_, i) => 54 + i * 9).map((y) => (
          <g key={y}>
            <path d={`M${44 + Math.abs(y - 90) * 0.01} ${y} l-16 -5`} strokeWidth="1" />
            <path d={`M96 ${y + 4} l16 -5`} strokeWidth="1" />
          </g>
        ))}
      </g>
      <text x="70" y="286" textAnchor="middle" {...tiny}>
        root tip, longitudinal
      </text>
      <text x="124" y="236" {...small}>
        root cap
      </text>
      <text x="124" y="190" {...small}>
        meristem
      </text>
      <text x="124" y="150" {...small}>
        elongation
      </text>
      <text x="124" y="96" {...small}>
        maturation (root hairs)
      </text>
      {/* cross-section */}
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <circle cx={cx} cy={cy} r="104" strokeWidth="3" fill="#F7F2E8" />
        <circle cx={cx} cy={cy} r="96" strokeWidth="1.2" fill="url(#hatch-light)" opacity="0.45" />
        <circle cx={cx} cy={cy} r="46" strokeWidth="2.6" stroke={SAGE} />
        <circle cx={cx} cy={cy} r="38" strokeWidth="1.2" />
        {/* xylem star (four arms) */}
        {[0, 90, 180, 270].map((a) => (
          <path key={a} transform={`rotate(${a} ${cx} ${cy})`} d={`M${cx} ${cy - 34} L${cx + 11} ${cy - 11} L${cx} ${cy} L${cx - 11} ${cy - 11} Z`} fill="url(#hatch-camel)" strokeWidth="1.5" />
        ))}
        {/* phloem between arms */}
        {[45, 135, 225, 315].map((a) => (
          <circle key={a} transform={`rotate(${a} ${cx} ${cy})`} cx={cx} cy={cy - 24} r="7.5" fill="url(#hatch-burgundy)" strokeWidth="1.2" />
        ))}
      </g>
      <Lead x1={cx} y1={cy - 104} x2={cx + 56} y2={24} text="epidermis" />
      <Lead x1={cx - 70} y1={cy - 50} x2={cx - 136} y2={48} text="cortex" anchor="end" />
      <Lead x1={cx + 33} y1={cy + 33} x2={cx + 112} y2={cy + 76} text="endodermis (Casparian strip)" anchor="start" dy={0} />
      <Lead x1={cx} y1={cy - 20} x2={cx - 128} y2={cy + 96} text="xylem star · phloem between arms" anchor="start" />
      <text x={cx} y="292" textAnchor="middle" {...tiny}>
        eudicot root, cross-section
      </text>
    </svg>
  );
}

function StemSections() {
  const ring = (cx: number, cy: number, r: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n - Math.PI / 2;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
    });
  return (
    <svg viewBox="0 0 600 260" width="620" role="img" aria-label="Eudicot stem with a ring of bundles, monocot stem with scattered bundles, and a woody stem with annual rings">
      {[
        { cx: 95, cy: 120, title: 'eudicot: ring of bundles' },
        { cx: 300, cy: 120, title: 'monocot: scattered bundles' },
        { cx: 505, cy: 120, title: 'woody stem: annual rings' },
      ].map((p, k) => (
        <g key={p.title}>
          <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
            <circle cx={p.cx} cy={p.cy} r="82" strokeWidth="2.8" fill="#F7F2E8" />
            <circle cx={p.cx} cy={p.cy} r="75" strokeWidth="1" fill="url(#hatch-light)" opacity="0.4" />
            {k === 0 &&
              ring(p.cx, p.cy, 54, 9).map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <circle r="11" strokeWidth="1.5" />
                  <path d="M-10 0 h20" strokeWidth="1" />
                  <path d="M-10 -10 h20 v10 h-20 Z" fill="url(#hatch-burgundy)" stroke="none" opacity="0.85" />
                  <path d="M-10 1 h20 v9 h-20 Z" fill="url(#hatch-camel)" stroke="none" opacity="0.9" />
                </g>
              ))}
            {k === 1 &&
              [
                [0, 0],
                [34, -22],
                [-30, -30],
                [44, 24],
                [-44, 18],
                [8, 44],
                [-14, -52],
                [58, -4],
                [-58, -8],
                [24, -54],
                [-24, 52],
                [0, -34],
              ].map(([dx, dy], i) => (
                <g key={i} transform={`translate(${p.cx + dx} ${p.cy + dy})`}>
                  <circle r="9" strokeWidth="1.4" fill="url(#hatch-camel)" />
                  <circle cx="0" cy="-3" r="3" strokeWidth="1" fill="url(#hatch-burgundy)" />
                </g>
              ))}
            {k === 2 && (
              <g>
                {[70, 60, 52, 42, 34, 24].map((r, i) => (
                  <circle key={r} cx={p.cx} cy={p.cy} r={r} strokeWidth={i % 2 ? 1.9 : 0.9} />
                ))}
                <circle cx={p.cx} cy={p.cy} r="14" strokeWidth="1.4" fill="url(#stipple)" />
                <circle cx={p.cx} cy={p.cy} r="76" strokeWidth="2.6" stroke={BURG} />
              </g>
            )}
          </g>
          <text x={p.cx} y={p.cy + 112} textAnchor="middle" {...small}>
            {p.title}
          </text>
        </g>
      ))}
      <text x="505" y="30" textAnchor="middle" {...tiny} fill={BURG}>
        bark (outside the cambium)
      </text>
      <text x="505" y="246" textAnchor="middle" {...tiny}>
        one ring = one growing season
      </text>
    </svg>
  );
}

function LeafSection() {
  return (
    <svg viewBox="0 0 480 280" width="580" role="img" aria-label="Leaf cross-section with cuticle, epidermis, palisade and spongy mesophyll, a vein and a stoma">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* cuticle + upper epidermis */}
        <path d="M40 46 H400" strokeWidth="3" stroke={CAMEL} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={40 + i * 40} y="48" width="40" height="22" strokeWidth="1.3" fill="#F7F2E8" />
        ))}
        {/* palisade */}
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={42 + i * 25.5} y="72" width="22" height="52" rx="7" strokeWidth="1.4" fill="url(#hatch-sage)" />
        ))}
        {/* spongy */}
        {[
          [70, 150],
          [112, 172],
          [150, 146],
          [196, 174],
          [238, 148],
          [300, 170],
          [340, 146],
          [378, 172],
          [92, 196],
          [168, 198],
          [268, 196],
          [356, 198],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="15" strokeWidth="1.4" fill="url(#hatch-light)" />
        ))}
        {/* vein */}
        <g transform="translate(262 170)">
          <circle r="27" strokeWidth="1.8" fill="#F7F2E8" />
          <path d="M-18 -8 a 20 20 0 0 1 36 0 Z" fill="url(#hatch-camel)" strokeWidth="1.2" />
          <path d="M-18 8 a 20 20 0 0 0 36 0 Z" fill="url(#hatch-burgundy)" strokeWidth="1.2" />
        </g>
        {/* lower epidermis with a stoma */}
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={40 + i * 40} y="216" width="40" height="22" strokeWidth="1.3" fill="#F7F2E8" />
        ))}
        <path d="M40 240 H400" strokeWidth="2.4" stroke={CAMEL} />
        <g transform="translate(180 227)">
          <path d="M-20 -11 a 14 11 0 0 1 0 22 Z" fill="url(#hatch-fine)" strokeWidth="1.5" />
          <path d="M20 -11 a 14 11 0 0 0 0 22 Z" fill="url(#hatch-fine)" strokeWidth="1.5" />
          <path d="M0 -13 V13" strokeWidth="0.8" strokeDasharray="2 2" />
          <path d="M0 22 V44" strokeWidth="1.2" markerEnd="url(#arrow)" />
          <path d="M-10 44 V24" strokeWidth="1.2" stroke={BURG} markerEnd="url(#arrow-burgundy)" />
        </g>
      </g>
      <Lead x1={400} y1={46} x2={436} y2={34} text="cuticle" />
      <Lead x1={396} y1={58} x2={436} y2={62} text="upper epidermis" />
      <Lead x1={384} y1={96} x2={436} y2={100} text="palisade" />
      <Lead x1={382} y1={172} x2={436} y2={150} text="spongy + air spaces" />
      <Lead x1={286} y1={186} x2={436} y2={196} text="vein (xylem / phloem)" />
      <Lead x1={394} y1={228} x2={436} y2={232} text="lower epidermis" />
      <text x="196" y="274" {...small}>
        H₂O out
      </text>
      <text x="124" y="274" {...small} fill={BURG}>
        CO₂ in
      </text>
    </svg>
  );
}

function Stomata() {
  const pair = (x: number, open: boolean) => (
    <g transform={`translate(${x} 92)`}>
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d={`M-46 ${open ? -14 : -4} a 34 ${open ? 26 : 12} 0 0 1 92 0 a 34 ${open ? 26 : 12} 0 0 1 -92 0`} strokeWidth="2.4" fill="url(#hatch-sage)" />
        <ellipse rx={open ? 15 : 2.5} ry={open ? 20 : 15} fill="#F2EBDD" strokeWidth="2" />
        <path d={`M${open ? -15 : -2.5} 0 a ${open ? 15 : 2.5} ${open ? 20 : 15} 0 0 0 ${open ? 30 : 5} 0`} strokeWidth="0.8" opacity="0.6" />
      </g>
      <text x="0" y="68" textAnchor="middle" {...small}>
        {open ? 'open: K⁺ and water in, turgid' : 'closed: K⁺ and water out, flaccid'}
      </text>
      {open ? (
        <g>
          <text x="0" y="-52" textAnchor="middle" {...tiny} fill={BURG}>
            K⁺ → → H₂O →
          </text>
        </g>
      ) : (
        <text x="0" y="-52" textAnchor="middle" {...tiny} fill={BURG}>
          ABA signal → K⁺ out
        </text>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 420 190" width="520" role="img" aria-label="Guard cells with the stoma open and closed">
      {pair(110, true)}
      {pair(310, false)}
      <text x="210" y="178" textAnchor="middle" {...tiny}>
        unevenly thickened inner walls make turgid guard cells bow apart
      </text>
    </svg>
  );
}

function FlowerSection() {
  return (
    <svg viewBox="0 0 470 300" width="570" role="img" aria-label="Longitudinal section of a flower showing sepal, petal, stamen and carpel with ovules">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* receptacle and stalk */}
        <path d="M225 250 V290" strokeWidth="3" />
        <path d="M196 250 C200 232 250 232 254 250 Z" strokeWidth="2" fill="url(#hatch-light)" />
        {/* sepals */}
        <path d="M198 246 C168 240 150 222 146 200 C170 214 190 226 202 238 Z" strokeWidth="1.8" fill="url(#hatch-sage)" />
        <path d="M252 246 C282 240 300 222 304 200 C280 214 260 226 248 238 Z" strokeWidth="1.8" fill="url(#hatch-sage)" />
        {/* petals */}
        <path d="M202 240 C160 218 130 170 128 118 C166 150 196 196 208 230 Z" strokeWidth="2" fill="url(#hatch-burgundy)" opacity="0.92" />
        <path d="M248 240 C290 218 320 170 322 118 C284 150 254 196 242 230 Z" strokeWidth="2" fill="url(#hatch-burgundy)" opacity="0.92" />
        {/* stamens */}
        {[
          [-1, 184, 70],
          [1, 272, 76],
        ].map(([, x, top]) => (
          <g key={x}>
            <path d={`M225 244 C${x} 200 ${x} 140 ${x} ${top + 18}`} strokeWidth="1.5" />
            <ellipse cx={x} cy={top + 6} rx="11" ry="15" strokeWidth="1.7" fill="url(#crosshatch)" />
          </g>
        ))}
        {/* carpel */}
        <path d="M206 244 C200 212 206 186 214 170 L236 170 C244 186 250 212 244 244 Z" strokeWidth="2.2" fill="#F7F2E8" />
        <path d="M225 170 V86" strokeWidth="2.6" />
        <path d="M206 86 C206 70 244 70 244 86 C244 98 206 98 206 86 Z" strokeWidth="2.2" fill="url(#stipple)" />
        {/* ovules */}
        {[
          [215, 214],
          [235, 214],
          [215, 232],
          [235, 232],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="7" strokeWidth="1.5" fill="url(#hatch-fine)" />
            <circle cx={x} cy={y} r="2.6" strokeWidth="0.9" fill="#F2EBDD" />
          </g>
        ))}
        {/* pollen tube */}
        <path d="M232 92 C248 120 244 160 238 196" strokeWidth="1.3" stroke={BURG} strokeDasharray="4 3" markerEnd="url(#arrow-burgundy)" />
      </g>
      <Lead x1={225} y1={86} x2={316} y2={62} text="stigma" />
      <Lead x1={225} y1={130} x2={316} y2={110} text="style" />
      <Lead x1={272} y1={76} x2={352} y2={150} text="anther (pollen)" />
      <Lead x1={244} y1={214} x2={336} y2={214} text="ovary with ovules" />
      <Lead x1={128} y1={150} x2={44} y2={130} text="petal (corolla)" anchor="end" />
      <Lead x1={150} y1={214} x2={44} y2={210} text="sepal (calyx)" anchor="end" />
      <Lead x1={238} y1={190} x2={116} y2={272} text="pollen tube to ovule" anchor="end" />
    </svg>
  );
}

function SeedFruit() {
  return (
    <svg viewBox="0 0 560 270" width="600" role="img" aria-label="Bean seed opened to show the embryo and cotyledons, with four fruit types in section">
      {/* seed */}
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M30 136 C30 72 90 44 136 44 C134 118 134 156 136 230 C90 230 30 200 30 136 Z" strokeWidth="2.8" fill="url(#hatch-light)" />
        <path d="M136 44 C150 44 152 230 136 230" strokeWidth="2.2" fill="none" />
        {/* embryo */}
        <path d="M120 112 C106 118 100 132 102 146 C104 162 116 170 128 168" strokeWidth="2" stroke={BURG} />
        <path d="M128 168 C122 184 116 196 112 206" strokeWidth="2.4" stroke={BURG} />
        <path d="M122 116 C128 104 132 96 134 86" strokeWidth="1.8" stroke={BURG} />
      </g>
      <Lead x1={78} y1={88} x2={28} y2={34} text="cotyledon (food store)" />
      <Lead x1={112} y1={206} x2={150} y2={248} text="radicle" />
      <Lead x1={134} y1={86} x2={176} y2={62} text="plumule" />
      <Lead x1={33} y1={160} x2={16} y2={216} text="testa" />
      {/* fruit types */}
      {[
        { x: 260, name: 'berry', draw: 'berry' },
        { x: 350, name: 'drupe', draw: 'drupe' },
        { x: 440, name: 'capsule', draw: 'capsule' },
        { x: 524, name: 'legume', draw: 'legume' },
      ].map((f) => (
        <g key={f.name}>
          <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)" transform={`translate(${f.x} 120)`}>
            {f.draw === 'berry' && (
              <g>
                <circle r="38" strokeWidth="2.4" fill="url(#hatch-light)" />
                {[
                  [-12, -8],
                  [10, -14],
                  [14, 10],
                  [-8, 14],
                  [0, 0],
                ].map(([x, y]) => (
                  <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="6" ry="4.5" strokeWidth="1.2" fill="url(#hatch)" />
                ))}
              </g>
            )}
            {f.draw === 'drupe' && (
              <g>
                <circle r="38" strokeWidth="2.4" fill="url(#hatch-light)" />
                <circle r="18" strokeWidth="2.6" fill="url(#crosshatch)" />
                <circle r="9" strokeWidth="1.2" fill="#F2EBDD" />
              </g>
            )}
            {f.draw === 'capsule' && (
              <g>
                <path d="M-26 -34 C-34 0 -30 26 -20 36 L20 36 C30 26 34 0 26 -34 Z" strokeWidth="2.4" fill="url(#hatch-light)" />
                <path d="M-18 -34 C-12 -42 12 -42 18 -34" strokeWidth="1.6" />
                <path d="M0 -34 V30 M-14 -30 V26 M14 -30 V26" strokeWidth="0.9" strokeDasharray="3 3" />
                {[-18, -6, 6, 18].map((x) => (
                  <circle key={x} cx={x} cy="20" r="3.4" strokeWidth="1" fill="url(#hatch)" />
                ))}
              </g>
            )}
            {f.draw === 'legume' && (
              <g>
                <path d="M-14 -44 C14 -36 22 0 10 44 C-10 40 -22 0 -14 -44 Z" strokeWidth="2.4" fill="url(#hatch-light)" />
                <path d="M-14 -44 C-2 -8 0 20 10 44" strokeWidth="1" strokeDasharray="3 3" />
                {[-28, -8, 12, 30].map((y) => (
                  <circle key={y} cx="-2" cy={y} r="6" strokeWidth="1.2" fill="url(#hatch)" />
                ))}
              </g>
            )}
          </g>
          <text x={f.x} y="196" textAnchor="middle" {...small}>
            {f.name}
          </text>
        </g>
      ))}
      <text x="390" y="238" textAnchor="middle" {...tiny}>
        pericarp fleshy (berry), stony inner layer (drupe), dry and splitting (capsule, legume)
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Unit 3: transport                                                   */
/* ------------------------------------------------------------------ */

function TransportPlate() {
  return (
    <svg viewBox="0 0 520 320" width="600" role="img" aria-label="Water rising in the xylem by cohesion-tension, and sugar moving in the phloem by pressure flow">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* xylem column */}
        <rect x="86" y="40" width="34" height="230" strokeWidth="2.4" fill="url(#hatch-camel)" opacity="0.85" />
        <rect x="86" y="40" width="34" height="230" strokeWidth="2.4" fill="none" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M88 ${62 + i * 32} h30`} strokeWidth="0.8" strokeDasharray="3 3" />
        ))}
        <path d="M103 262 V62" strokeWidth="1.6" stroke={BURG} markerEnd="url(#arrow-burgundy)" />
        {/* leaf at top */}
        <path d="M120 54 C154 36 196 40 214 58 C190 76 148 78 120 66 Z" strokeWidth="2" fill="url(#hatch-sage)" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${160 + i * 16} 40 l6 -16`} strokeWidth="1.1" markerEnd="url(#arrow)" />
        ))}
        {/* soil */}
        <path d="M40 272 H200" strokeWidth="1.4" strokeDasharray="6 4" />
        <path d="M103 272 V300" strokeWidth="1.4" markerEnd="url(#arrow)" />
        {/* phloem */}
        <rect x="350" y="40" width="34" height="230" strokeWidth="2.4" fill="url(#hatch-burgundy)" opacity="0.85" />
        <rect x="350" y="40" width="34" height="230" strokeWidth="2.4" fill="none" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M350 ${76 + i * 34} h34`} strokeWidth="1.3" />
        ))}
        <path d="M367 70 V246" strokeWidth="1.6" stroke={SAGE} markerEnd="url(#arrow)" />
        <path d="M384 62 h30" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <path d="M414 250 h-30" strokeWidth="1.4" markerEnd="url(#arrow)" />
        <path d="M322 56 C356 38 398 42 416 60 C392 78 350 80 322 68 Z" strokeWidth="2" fill="url(#hatch-sage)" />
        <circle cx="400" cy="282" r="20" strokeWidth="2" fill="url(#stipple)" />
      </g>
      <text x="152" y="22" textAnchor="middle" {...label}>
        xylem: cohesion–tension
      </text>
      <text x="398" y="22" textAnchor="middle" {...label}>
        phloem: pressure flow
      </text>
      <text x="196" y="36" {...tiny}>
        transpiration
      </text>
      <text x="132" y="160" {...small} fill={BURG}>
        tension pulls
      </text>
      <text x="124" y="300" {...small}>
        uptake from soil (low ψ pulls)
      </text>
      <text x="420" y="66" {...tiny}>
        sucrose loaded (source)
      </text>
      <text x="420" y="254" {...tiny} textAnchor="start">
        unloaded (sink)
      </text>
      <text x="400" y="316" textAnchor="middle" {...tiny}>
        root / tuber sink
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Unit 4: diversity                                                   */
/* ------------------------------------------------------------------ */

function LandPlantTree() {
  const nodes: [number, number, string][] = [
    [120, 250, 'bryophytes'],
    [210, 210, 'lycophytes'],
    [290, 176, 'ferns'],
    [372, 128, 'gymnosperms'],
    [452, 84, 'angiosperms'],
  ];
  return (
    <svg viewBox="0 0 540 300" width="600" role="img" aria-label="Evolutionary tree of land plants with the innovations that separate the groups">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M40 286 C80 280 100 268 120 250" strokeWidth="2.6" />
        <path d="M86 266 C140 248 170 232 210 210" strokeWidth="2.4" />
        <path d="M150 236 C206 216 250 196 290 176" strokeWidth="2.2" />
        <path d="M230 200 C286 176 330 152 372 128" strokeWidth="2.2" />
        <path d="M322 156 C376 128 414 108 452 84" strokeWidth="2.2" />
        {[
          [86, 266, 'vascular tissue'],
          [150, 236, 'true leaves & roots'],
          [230, 200, 'seeds & pollen'],
          [322, 156, 'flowers & fruit'],
        ].map(([x, y]) => (
          <circle key={`${x}`} cx={x as number} cy={y as number} r="5.4" strokeWidth="1.8" fill={BURG} />
        ))}
        {nodes.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="8" strokeWidth="2" fill="url(#hatch-sage)" />
        ))}
      </g>
      {nodes.map(([x, y, n]) => (
        <text key={n} x={x + 14} y={y + 4} {...label}>
          {n}
        </text>
      ))}
      {[
        [86, 266, 'vascular tissue'],
        [150, 236, 'true leaves & roots'],
        [230, 200, 'seeds & pollen'],
        [322, 156, 'flowers & fruit'],
      ].map(([x, y, t]) => (
        <text key={t as string} x={(x as number) - 8} y={(y as number) + 22} textAnchor="end" {...small} fill={BURG}>
          {t as string}
        </text>
      ))}
      <text x="20" y="298" {...tiny}>
        common ancestor of land plants
      </text>
    </svg>
  );
}

function LifeCycle() {
  return (
    <svg viewBox="0 0 500 300" width="580" role="img" aria-label="Alternation of generations between sporophyte and gametophyte">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M250 60 C340 60 410 110 410 150 C410 196 340 240 250 240 C160 240 90 196 90 150 C90 110 160 60 250 60" strokeWidth="2.2" strokeDasharray="7 5" />
        <path d="M352 92 l16 -4 l-2 18" strokeWidth="2" />
        <path d="M150 210 l-16 4 l2 -18" strokeWidth="2" />
        {/* sporophyte box */}
        <rect x="186" y="34" width="128" height="52" rx="8" strokeWidth="2.2" fill="url(#hatch-camel)" opacity="0.9" />
        <rect x="186" y="214" width="128" height="52" rx="8" strokeWidth="2.2" fill="url(#hatch-sage)" opacity="0.9" />
        <rect x="396" y="124" width="92" height="46" rx="8" strokeWidth="1.8" fill="#F7F2E8" />
        <rect x="14" y="124" width="92" height="46" rx="8" strokeWidth="1.8" fill="#F7F2E8" />
      </g>
      <text x="250" y="58" textAnchor="middle" {...label}>
        sporophyte (2n)
      </text>
      <text x="250" y="76" textAnchor="middle" {...tiny}>
        the fern frond, the whole flowering plant
      </text>
      <text x="250" y="238" textAnchor="middle" {...label}>
        gametophyte (n)
      </text>
      <text x="250" y="256" textAnchor="middle" {...tiny}>
        the moss plant; pollen and embryo sac in flowers
      </text>
      <text x="442" y="146" textAnchor="middle" {...small}>
        spores (n)
      </text>
      <text x="442" y="162" textAnchor="middle" {...tiny}>
        by meiosis
      </text>
      <text x="60" y="146" textAnchor="middle" {...small}>
        zygote (2n)
      </text>
      <text x="60" y="162" textAnchor="middle" {...tiny}>
        fertilisation
      </text>
      <text x="340" y="196" {...tiny} fill={BURG}>
        gametes by mitosis
      </text>
      <text x="250" y="292" textAnchor="middle" {...tiny}>
        the gametophyte shrinks from mosses to flowering plants
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Unit 5: biosynthesis                                                */
/* ------------------------------------------------------------------ */

function PathwaysPlate() {
  const box = (x: number, y: number, w: number, h: number, t: string, sub: string, fill: string) => (
    <g key={t}>
      <g filter="url(#rough)">
        <rect x={x} y={y} width={w} height={h} rx="7" stroke={INK} strokeWidth="1.9" fill={fill} />
      </g>
      <text x={x + w / 2} y={y + 19} textAnchor="middle" {...small}>
        {t}
      </text>
      <text x={x + w / 2} y={y + 33} textAnchor="middle" {...tiny}>
        {sub}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 560 332" width="620" role="img" aria-label="Biosynthetic routes from primary metabolism to the main classes of secondary metabolites">
      {box(206, 14, 148, 44, 'photosynthesis → sugars', 'primary metabolism', 'url(#hatch-light)')}
      <g fill="none" stroke={INK} filter="url(#rough)">
        <path d="M250 58 C190 80 150 92 110 112" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <path d="M280 58 V112" strokeWidth="1.6" markerEnd="url(#arrow)" />
        <path d="M316 58 C374 80 410 92 452 112" strokeWidth="1.6" markerEnd="url(#arrow)" />
      </g>
      {box(28, 114, 160, 44, 'shikimate pathway', 'Phe, Tyr, Trp', 'url(#hatch-sage)')}
      {box(204, 114, 152, 44, 'acetate–malonate', 'acetyl-CoA', 'url(#hatch-camel)')}
      {box(372, 114, 160, 44, 'mevalonate / MEP', 'C₅ isoprene units', 'url(#hatch-fine)')}
      <g fill="none" stroke={INK} filter="url(#rough)">
        <path d="M70 158 V210" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M146 158 C150 180 170 194 196 210" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M250 158 C244 180 232 192 220 206" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M310 158 V210" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M452 158 V210" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M110 158 C120 200 150 246 196 272" strokeWidth="1.3" stroke={BURG} strokeDasharray="4 3" markerEnd="url(#arrow-burgundy)" />
      </g>
      {box(14, 212, 112, 44, 'phenolics', 'lignin, tannins', '#F7F2E8')}
      {box(140, 212, 132, 44, 'flavonoids', 'two routes combined', '#F7F2E8')}
      {box(284, 212, 100, 44, 'polyketides', 'anthraquinones', '#F7F2E8')}
      {box(398, 212, 146, 44, 'terpenoids & steroids', 'oils, cardiac genins', '#F7F2E8')}
      {box(150, 272, 160, 44, 'alkaloids', 'from amino acids', 'url(#hatch-burgundy)')}
      <text x="330" y="300" {...tiny}>
        dashed line: amino-acid route to most alkaloids
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Units 5–7: plant portraits                                          */
/* ------------------------------------------------------------------ */

function Foxglove() {
  /** A pendant flared tube, hanging down and outwards from the spike. */
  const bell = (x: number, y: number, k: number, dir: 1 | -1) => (
    <g key={`${x}-${y}-${dir}`} transform={`translate(${x} ${y}) rotate(${dir * 34}) scale(${k})`}>
      <path d="M-4 0 C-11 13 -16 30 -16 46 L16 46 C16 30 11 13 4 0 Z" strokeWidth="2" fill="url(#hatch-burgundy)" />
      <ellipse cy="46" rx="16" ry="6" strokeWidth="1.8" fill="#F2EBDD" />
      {[
        [-6, 45],
        [3, 48],
        [8, 43],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill={BURG} stroke="none" />
      ))}
      <path d="M-4 2 C-9 14 -13 28 -13 44" strokeWidth="0.8" opacity="0.7" />
      {/* the short green calyx at the attachment */}
      <path d="M-6 -2 C-2 -8 2 -8 6 -2 C2 2 -2 2 -6 -2 Z" strokeWidth="1.3" fill="url(#hatch-sage)" />
    </g>
  );
  return (
    <svg viewBox="0 0 460 340" width="540" role="img" aria-label="Foxglove: a tall spike of pendant tubular spotted flowers above a rosette of soft veined leaves">
      <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)">
        <path d="M236 302 C232 236 242 148 234 38" strokeWidth="3" />
        {/* unopened buds at the tip */}
        <path d="M234 38 C224 30 228 16 237 12 C246 20 244 34 234 38 Z" strokeWidth="1.6" fill="url(#hatch)" />
        <path d="M235 58 C226 51 228 40 236 36 C244 43 243 55 235 58 Z" strokeWidth="1.4" fill="url(#hatch)" />
        {bell(238, 70, 0.6, 1)}
        {bell(230, 114, 0.74, -1)}
        {bell(238, 158, 0.88, 1)}
        {bell(230, 206, 0.98, -1)}
        {bell(238, 252, 1.02, 1)}
        {[
          [-26, 62],
          [-152, 68],
          [-6, 50],
          [-174, 54],
        ].map(([rot, len], i) => (
          <g key={i} transform={`translate(236 302) rotate(${rot})`}>
            <path d={`M0 0 C${len * 0.3} ${-len * 0.34} ${len * 0.72} ${-len * 0.3} ${len} 0 C${len * 0.72} ${len * 0.3} ${len * 0.3} ${len * 0.34} 0 0 Z`} fill="url(#hatch-sage)" strokeWidth="1.8" />
            <path d={`M0 0 L${len * 0.93} 0`} strokeWidth="1" />
            {[0.3, 0.5, 0.7].map((t) => (
              <g key={t}>
                <path d={`M${len * t} 0 q${len * 0.07} ${-len * 0.1} ${len * 0.16} ${-len * 0.15}`} strokeWidth="0.7" />
                <path d={`M${len * t} 0 q${len * 0.07} ${len * 0.1} ${len * 0.16} ${len * 0.15}`} strokeWidth="0.7" />
              </g>
            ))}
          </g>
        ))}
      </g>
      <Lead x1={198} y1={248} x2={120} y2={186} text="pendant tube," anchor="end" />
      <text x="116" y="204" textAnchor="end" {...small}>
        spotted inside
      </text>
      <Lead x1={237} y1={16} x2={302} y2={30} text="buds open from the base up" />
      <Lead x1={302} y1={290} x2={348} y2={250} text="first-year rosette:" />
      <text x="352" y="266" {...small}>
        soft, veined leaves
      </text>
      <text x="230" y="332" textAnchor="middle" {...tiny}>
        Digitalis purpurea L. (Plantaginaceae) — all parts contain cardiac glycosides
      </text>
    </svg>
  );
}

function Willow() {
  return (
    <svg viewBox="0 0 420 300" width="520" role="img" aria-label="Willow: a branch with narrow lance-shaped leaves, a catkin, and a strip of bark">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M40 46 C120 70 200 110 300 180" strokeWidth="2.8" />
        {Array.from({ length: 7 }, (_, i) => {
          const t = 0.1 + i * 0.13;
          const x = 40 + 260 * t;
          const y = 46 + 134 * t * t + 30 * t;
          const rot = 34 + i * 4;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? rot : rot + 44})`}>
              <path d="M0 0 C16 -9 54 -11 78 0 C54 11 16 9 0 0 Z" strokeWidth="1.7" fill="url(#hatch-sage)" />
              <path d="M2 0 H74" strokeWidth="0.8" />
            </g>
          );
        })}
        {/* catkin */}
        <g transform="translate(118 96) rotate(24)">
          <path d="M0 0 C18 -8 46 -6 58 0 C46 10 18 10 0 0 Z" strokeWidth="1.6" fill="url(#stipple)" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${6 + i * 6} -5 l2 -7`} strokeWidth="0.9" />
          ))}
        </g>
        {/* bark strip */}
        <g transform="translate(316 36)">
          <path d="M0 0 h64 v124 h-64 Z" strokeWidth="2.2" fill="url(#hatch)" />
          <path d="M0 0 C10 10 10 114 0 124" strokeWidth="1.4" fill="none" />
          {[18, 42, 66, 92].map((y) => (
            <path key={y} d={`M4 ${y} C24 ${y + 8} 44 ${y - 6} 62 ${y + 4}`} strokeWidth="0.8" />
          ))}
        </g>
      </g>
      <Lead x1={200} y1={128} x2={132} y2={200} text="narrow lance-shaped leaves" anchor="start" />
      <Lead x1={146} y1={104} x2={92} y2={60} text="catkin" anchor="end" />
      <Lead x1={316} y1={96} x2={262} y2={116} text="bark: contains salicin" anchor="end" />
      <text x="210" y="288" textAnchor="middle" {...tiny}>
        Salix alba L. (Salicaceae) — salicin → salicylic acid; aspirin is the synthetic acetyl derivative
      </text>
    </svg>
  );
}

function Belladonna() {
  return (
    <svg viewBox="0 0 420 320" width="520" role="img" aria-label="Deadly nightshade: bell-shaped flower, shiny black berry on a five-pointed calyx, and ovate leaves">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M196 300 C192 236 206 168 200 92" strokeWidth="2.8" />
        {/* leaves */}
        {[
          [-150, 70, 250],
          [-26, 76, 206],
          [-162, 60, 162],
          [-16, 58, 128],
        ].map(([rot, len, y], i) => (
          <g key={i} transform={`translate(${199 + (i % 2 ? 4 : -4)} ${y}) rotate(${rot})`}>
            <path d={`M0 0 C${len * 0.28} ${-len * 0.4} ${len * 0.74} ${-len * 0.32} ${len} 0 C${len * 0.74} ${len * 0.32} ${len * 0.28} ${len * 0.4} 0 0 Z`} fill="url(#hatch-sage)" strokeWidth="1.8" />
            <path d={`M0 0 L${len * 0.93} 0`} strokeWidth="1" />
          </g>
        ))}
        {/* flower, nodding bell */}
        <g transform="translate(150 120) rotate(150)">
          <path d="M0 0 C-14 4 -18 16 -16 28 C-13 40 -4 46 4 44 C14 41 20 30 18 18 C16 6 10 0 0 0 Z" strokeWidth="1.9" fill="url(#hatch-burgundy)" />
          <path d="M-12 34 C-4 44 10 42 16 32" strokeWidth="1.1" fill="none" />
        </g>
        {/* berry on calyx */}
        <g transform="translate(250 150)">
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0 0 C-8 -10 -5 -26 0 -30 C5 -26 8 -10 0 0 Z" strokeWidth="1.5" fill="url(#hatch-sage)" />
          ))}
          <circle r="19" strokeWidth="2.4" fill="url(#crosshatch)" />
          <circle cx="-6" cy="-7" r="5" fill="#F2EBDD" opacity="0.85" stroke="none" />
        </g>
      </g>
      <Lead x1={142} y1={140} x2={56} y2={118} text="nodding bell-shaped flower" anchor="end" />
      <Lead x1={268} y1={140} x2={352} y2={110} text="shiny black berry" />
      <Lead x1={250} y1={126} x2={344} y2={166} text="five-pointed green calyx" />
      <text x="210" y="304" textAnchor="middle" {...tiny}>
        Atropa belladonna L. (Solanaceae) — tropane alkaloids in every part. Learn it to avoid it.
      </text>
    </svg>
  );
}

function PoppyCapsule() {
  return (
    <svg viewBox="0 0 420 300" width="520" role="img" aria-label="Opium poppy capsule in section, showing the laticifer network and seeds">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M150 290 C146 242 156 206 152 178" strokeWidth="3" />
        {/* capsule */}
        <g transform="translate(152 120)">
          <path d="M-56 24 C-62 -14 -40 -48 0 -48 C40 -48 62 -14 56 24 C50 50 28 60 0 60 C-28 60 -50 50 -56 24 Z" strokeWidth="2.8" fill="url(#hatch-light)" />
          {/* stigmatic disc */}
          <path d="M-34 -46 C-20 -56 20 -56 34 -46" strokeWidth="2" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${-32 + i * 6.4} -46 l0 -9`} strokeWidth="1.1" />
          ))}
          {/* internal septa and seeds */}
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i * Math.PI) / 3;
            return <path key={i} d={`M0 6 L${46 * Math.cos(a)} ${6 + 44 * Math.sin(a)}`} strokeWidth="0.9" strokeDasharray="3 3" />;
          })}
          {[
            [-30, 10],
            [-16, 28],
            [8, 34],
            [26, 14],
            [18, -12],
            [-10, -14],
            [-34, -8],
            [34, 34],
            [-28, 40],
            [4, 8],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" strokeWidth="1" fill="url(#hatch)" />
          ))}
          {/* laticifers in the wall */}
          <path d="M-56 18 C-40 10 -34 -16 -18 -34" strokeWidth="1.6" stroke={BURG} />
          <path d="M56 18 C40 10 34 -16 18 -34" strokeWidth="1.6" stroke={BURG} />
          <path d="M-50 40 C-20 52 22 52 50 40" strokeWidth="1.4" stroke={BURG} />
        </g>
      </g>
      <Lead x1={152} y1={70} x2={262} y2={46} text="stigmatic disc" />
      <Lead x1={196} y1={102} x2={286} y2={100} text="laticifers in the wall (latex)" />
      <Lead x1={162} y1={150} x2={272} y2={168} text="seeds in chambers" />
      <Lead x1={100} y1={160} x2={24} y2={196} text="capsule: a dry dehiscent fruit" anchor="start" dy={14} />
      <text x="210" y="288" textAnchor="middle" {...tiny}>
        Papaver somniferum L. (Papaveraceae) — latex contains morphine, codeine, thebaine, papaverine
      </text>
    </svg>
  );
}

function LookAlikes() {
  const leafPair = (x: number, y: number, kind: 'single' | 'paired' | 'tuft') => (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
      {kind === 'single' && (
        <g>
          {[-16, 12].map((rot, i) => (
            <g key={i} transform={`rotate(${rot})`}>
              <path d="M0 0 C-14 -30 -10 -74 0 -96 C10 -74 14 -30 0 0 Z" strokeWidth="1.8" fill="url(#hatch-sage)" />
              <path d="M0 -4 V-92" strokeWidth="0.8" />
              <path d="M0 0 V22" strokeWidth="2" />
            </g>
          ))}
        </g>
      )}
      {kind === 'paired' && (
        <g>
          <path d="M0 22 V-10" strokeWidth="2.4" />
          {[-24, 22].map((rot, i) => (
            <g key={i} transform={`rotate(${rot}) translate(0 -10)`}>
              <path d="M0 0 C-16 -28 -12 -70 0 -90 C12 -70 16 -28 0 0 Z" strokeWidth="1.8" fill="url(#hatch-sage)" />
              <path d="M-7 -14 C-3 -44 -1 -66 0 -86 M7 -14 C3 -44 1 -66 0 -86" strokeWidth="0.7" />
            </g>
          ))}
          <path d="M-9 -8 C-12 2 -12 12 -8 20 M9 -8 C12 2 12 12 8 20" strokeWidth="1.2" />
        </g>
      )}
      {kind === 'tuft' && (
        <g>
          {[-30, -8, 14, 34].map((rot) => (
            <g key={rot} transform={`rotate(${rot})`}>
              <path d="M0 10 C-9 -22 -7 -62 0 -86 C7 -62 9 -22 0 10 Z" strokeWidth="1.7" fill="url(#hatch-sage)" />
              <path d="M0 4 V-80" strokeWidth="0.7" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 540 300" width="600" role="img" aria-label="Three similar spring leaves distinguished by how they attach: one stalk each, paired and sheathing, or a stalkless tuft">
      {leafPair(100, 190, 'single')}
      {leafPair(280, 190, 'paired')}
      {leafPair(450, 190, 'tuft')}
      <text x="100" y="236" textAnchor="middle" {...label}>
        one stalk per leaf
      </text>
      <text x="100" y="256" textAnchor="middle" {...small}>
        each leaf rises separately
      </text>
      <text x="280" y="236" textAnchor="middle" {...label}>
        paired, sheathing
      </text>
      <text x="280" y="256" textAnchor="middle" {...small}>
        two leaves wrap one stem
      </text>
      <text x="450" y="236" textAnchor="middle" {...label}>
        stalkless tuft
      </text>
      <text x="450" y="256" textAnchor="middle" {...small}>
        several leaves from the ground
      </text>
      <text x="270" y="288" textAnchor="middle" {...tiny} fill={BURG}>
        Leaf attachment, not smell, separates look-alikes. If any leaf in a handful does not match, discard the whole handful.
      </text>
      <text x="270" y="28" textAnchor="middle" {...label}>
        how the leaves are attached
      </text>
    </svg>
  );
}

const MAP: Partial<Record<FigureKey, () => JSX.Element>> = {
  'plant-cell': PlantCell,
  'plant-habit': PlantHabit,
  'tissue-systems': TissueSystems,
  'root-section': RootSection,
  'stem-sections': StemSections,
  'leaf-section': LeafSection,
  stomata: Stomata,
  'flower-section': FlowerSection,
  'seed-fruit': SeedFruit,
  'transport-plate': TransportPlate,
  'land-plant-tree': LandPlantTree,
  'life-cycle': LifeCycle,
  'pathways-plate': PathwaysPlate,
  foxglove: Foxglove,
  willow: Willow,
  belladonna: Belladonna,
  'poppy-capsule': PoppyCapsule,
  lookalikes: LookAlikes,
};

/** Returns a botanical plate, or null if the key is not one of them. */
export function PlantFigure({ figure }: { figure: FigureKey }) {
  const C = MAP[figure];
  return C ? <C /> : null;
}

export const PLANT_FIGURE_KEYS = Object.keys(MAP) as FigureKey[];

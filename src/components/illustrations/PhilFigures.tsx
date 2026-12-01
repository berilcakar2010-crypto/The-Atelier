/**
 * Philosophy plates in the engraving style. Each plate draws the structure
 * of an idea (the tree of branches, an argument map, the cave, the square of
 * opposition, Kant’s grid, the dialectic, the ship of Theseus, the analysis
 * of knowledge, theories of mind, the trolley, the veil of ignorance and a
 * timeline) and labels it, so it teaches rather than decorates. All original
 * SVG; no traced or copied artwork.
 */
import type { FigureKey } from '../../domain/types';

const INK = '#292723';
const BURG = '#74313D';
const PAPER = '#F2EBDD';

const label = { fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fill: INK, fontStyle: 'italic' as const };
const small = { fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 10.5, fill: INK };
const tiny = { fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 9, fill: INK };

/** A rounded, hatched label box with one or two centred lines of text. */
function Box({ x, y, w, h, lines, fill = PAPER, stroke = INK, font = small }: { x: number; y: number; w: number; h: number; lines: string[]; fill?: string; stroke?: string; font?: typeof small }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={stroke} strokeWidth="1.6" filter="url(#rough)" />
      {lines.map((t, i) => (
        <text key={t} x={x + w / 2} y={y + h / 2 + (i - (lines.length - 1) / 2) * 13 + 4} textAnchor="middle" {...font}>
          {t}
        </text>
      ))}
    </g>
  );
}

const Arrow = ({ d, color = INK, w = 1.6, dash }: { d: string; color?: string; w?: number; dash?: string }) => (
  <path d={d} stroke={color} strokeWidth={w} fill="none" strokeDasharray={dash} markerEnd={color === BURG ? 'url(#phil-arrow-burg)' : 'url(#phil-arrow)'} />
);

const ArrowDefs = () => (
  <defs>
    <marker id="phil-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 Z" fill={INK} />
    </marker>
    <marker id="phil-arrow-burg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 Z" fill={BURG} />
    </marker>
  </defs>
);

/* ------------------------------------------------------------------ */

function BranchesTree() {
  const leaves: [number, number, string][] = [
    [96, 52, 'aesthetics'],
    [196, 30, 'ethics'],
    [300, 30, 'political'],
    [398, 54, 'religion'],
    [70, 112, 'mind'],
    [420, 116, 'science'],
    [128, 160, 'language'],
  ];
  return (
    <svg viewBox="0 0 500 330" width="560" role="img" aria-label="Tree of philosophy: logic as roots, metaphysics and epistemology as trunk, value and special branches above">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d="M30 270 H470" strokeWidth="1.2" strokeDasharray="6 5" />
        {/* roots */}
        {['M250 270 C230 290 200 300 170 318', 'M250 270 C270 292 300 302 330 318', 'M250 270 C250 292 248 306 250 322', 'M250 270 C222 280 180 284 140 296', 'M250 270 C280 282 320 286 360 296'].map((d) => (
          <path key={d} d={d} strokeWidth="2.2" />
        ))}
        {/* trunk */}
        <path d="M232 270 C236 220 232 180 238 140 L262 140 C268 180 264 220 268 270 Z" fill="url(#hatch)" strokeWidth="2.4" />
        {/* boughs */}
        {leaves.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M250 ${y < 100 ? 150 : 175} Q${(250 + x) / 2} ${y + 40} ${x} ${y + 14}`} strokeWidth="2" />
        ))}
        {leaves.map(([x, y]) => (
          <ellipse key={`l${x}`} cx={x} cy={y + 8} rx="44" ry="20" fill="url(#hatch-sage)" strokeWidth="1.6" opacity="0.95" />
        ))}
      </g>
      {leaves.map(([x, y, t]) => (
        <text key={t} x={x} y={y + 12} textAnchor="middle" {...label} fontSize={14}>
          {t}
        </text>
      ))}
      <text x="276" y="226" {...label} fontSize={14}>
        trunk: metaphysics
      </text>
      <text x="276" y="242" {...label} fontSize={14}>
        and epistemology
      </text>
      <text x="250" y="312" textAnchor="middle" {...label} fill={BURG}>
        logic
      </text>
      <text x="474" y="262" textAnchor="end" {...tiny}>
        theoretical below, practical (value) above
      </text>
      <text x="18" y="262" {...tiny}>
        roots: how to reason
      </text>
    </svg>
  );
}

function ArgumentMap() {
  return (
    <svg viewBox="0 0 480 300" width="560" role="img" aria-label="Argument map: two premises jointly support a conclusion; an objection attacks one premise">
      <ArrowDefs />
      <Box x={20} y={20} w={190} h={52} lines={['P1. All humans are mortal.']} fill="url(#hatch-light)" />
      <Box x={250} y={20} w={190} h={52} lines={['P2. Socrates is a human.']} fill="url(#hatch-light)" />
      <path d="M115 72 V110 H345 V72" stroke={INK} strokeWidth="1.6" fill="none" filter="url(#rough)" />
      <text x="230" y="104" textAnchor="middle" {...tiny}>
        linked premises (both needed)
      </text>
      <Arrow d="M230 110 V168" />
      <Box x={130} y={172} w={200} h={52} lines={['C. Socrates is mortal.']} fill="url(#hatch-sage)" />
      <Box x={330} y={236} w={140} h={50} lines={['Objection:', 'is a god a human?']} stroke={BURG} />
      <Arrow d="M400 236 C420 160 420 110 400 76" color={BURG} dash="5 4" />
      <text x="20" y="254" {...small}>
        valid: the conclusion cannot be false
      </text>
      <text x="20" y="270" {...small}>
        if both premises are true.
      </text>
      <text x="20" y="290" {...small} fill={BURG}>
        sound: valid and the premises really are true.
      </text>
    </svg>
  );
}

function CaveAllegory() {
  return (
    <svg viewBox="0 0 520 300" width="580" role="img" aria-label="Plato's cave: prisoners chained facing a wall of shadows, a fire and a low wall with carried objects behind them, the path up to the sunlit world outside">
      <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)">
        {/* cave rock */}
        <path d="M10 290 L10 70 C40 40 120 30 200 40 C260 46 300 60 330 90 L360 120 L520 120" strokeWidth="2.6" />
        <path d="M10 70 C40 40 120 30 200 40 C260 46 300 60 330 90 L360 120 L360 128 L330 98 C300 70 250 58 200 54 C120 46 50 58 20 80 Z" fill="url(#crosshatch)" strokeWidth="0.8" />
        <path d="M10 290 H520" strokeWidth="2.2" />
        {/* back wall with shadows */}
        <path d="M40 120 V280" strokeWidth="3" />
        <path d="M48 150 c10 -10 22 -10 30 0 l-2 26 h-26 Z" fill="#292723" opacity="0.75" strokeWidth="0.6" />
        <path d="M52 200 l18 -18 l18 18 v24 h-36 Z" fill="#292723" opacity="0.75" strokeWidth="0.6" />
        {/* prisoners */}
        {[110, 140, 170].map((x) => (
          <g key={x}>
            <circle cx={x} cy="236" r="9" fill="url(#hatch)" strokeWidth="1.4" />
            <path d={`M${x} 245 v26 M${x - 10} 260 h20`} strokeWidth="1.6" />
            <path d={`M${x - 12} 280 h24`} strokeWidth="2" stroke={BURG} strokeDasharray="3 2" />
          </g>
        ))}
        {/* low wall + carriers */}
        <path d="M220 250 H300 V290 H220 Z" fill="url(#hatch-light)" strokeWidth="1.8" />
        <path d="M240 250 l10 -24 l10 24" strokeWidth="1.4" />
        <path d="M270 236 c6 -8 16 -8 20 0 v14 h-20 Z" fill="url(#hatch-fine)" strokeWidth="1.2" />
        {/* fire */}
        <path d="M330 288 C322 268 336 258 332 240 C344 252 352 262 346 288 Z" fill="url(#hatch-burgundy)" strokeWidth="1.6" />
        {/* path up */}
        <path d="M352 290 C380 230 420 170 470 122" strokeWidth="1.4" strokeDasharray="6 4" />
        {/* sun */}
        <circle cx="470" cy="56" r="20" fill="url(#hatch-burgundy)" strokeWidth="1.8" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return <path key={i} d={`M${470 + 26 * Math.cos(a)} ${56 + 26 * Math.sin(a)} L${470 + 36 * Math.cos(a)} ${56 + 36 * Math.sin(a)}`} strokeWidth="1.2" />;
        })}
        {/* tree outside */}
        <path d="M400 120 V92" strokeWidth="2" />
        <circle cx="400" cy="80" r="14" fill="url(#hatch-sage)" strokeWidth="1.4" />
      </g>
      <text x="58" y="112" textAnchor="middle" {...small}>
        shadows
      </text>
      <text x="140" y="214" textAnchor="middle" {...small}>
        chained prisoners
      </text>
      <text x="260" y="242" textAnchor="middle" {...tiny}>
        objects carried
      </text>
      <text x="338" y="232" textAnchor="middle" {...small}>
        fire
      </text>
      <text x="420" y="200" {...label}>
        the ascent
      </text>
      <text x="470" y="104" textAnchor="middle" {...label} fill={BURG}>
        the Good
      </text>
      <text x="360" y="22" textAnchor="middle" {...small}>
        outside: the world of Forms
      </text>
    </svg>
  );
}

function SquareOfOpposition() {
  const c: Record<string, [number, number]> = { A: [90, 60], E: [390, 60], I: [90, 250], O: [390, 250] };
  return (
    <svg viewBox="0 0 480 310" width="540" role="img" aria-label="Aristotle's square of opposition: A all S are P, E no S are P, I some S are P, O some S are not P, with contraries, contradictories, subcontraries and subalterns">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        <path d={`M${c.A[0]} ${c.A[1]} H${c.E[0]}`} strokeWidth="1.8" />
        <path d={`M${c.I[0]} ${c.I[1]} H${c.O[0]}`} strokeWidth="1.8" />
        <path d={`M${c.A[0]} ${c.A[1]} V${c.I[1]} M${c.E[0]} ${c.E[1]} V${c.O[1]}`} strokeWidth="1.8" strokeDasharray="6 4" />
        <path d={`M${c.A[0]} ${c.A[1]} L${c.O[0]} ${c.O[1]} M${c.E[0]} ${c.E[1]} L${c.I[0]} ${c.I[1]}`} strokeWidth="2" stroke={BURG} />
        {Object.entries(c).map(([k, [x, y]]) => (
          <g key={k}>
            <circle cx={x} cy={y} r="22" fill={PAPER} strokeWidth="0" />
            <circle cx={x} cy={y} r="22" fill={k === 'A' || k === 'E' ? 'url(#hatch-light)' : 'url(#hatch-sage)'} strokeWidth="2" opacity="0.6" />
          </g>
        ))}
      </g>
      {Object.entries(c).map(([k, [x, y]]) => (
        <text key={k} x={x} y={y + 6} textAnchor="middle" {...label} fontSize={20}>
          {k}
        </text>
      ))}
      <text x="90" y="26" textAnchor="middle" {...small}>
        All S are P
      </text>
      <text x="390" y="26" textAnchor="middle" {...small}>
        No S is P
      </text>
      <text x="90" y="292" textAnchor="middle" {...small}>
        Some S is P
      </text>
      <text x="390" y="292" textAnchor="middle" {...small}>
        Some S is not P
      </text>
      <text x="240" y="52" textAnchor="middle" {...label}>
        contraries
      </text>
      <text x="240" y="268" textAnchor="middle" {...label}>
        subcontraries
      </text>
      <rect x="186" y="134" width="108" height="42" rx="4" fill={PAPER} />
      <text x="240" y="150" textAnchor="middle" {...label} fill={BURG}>
        contradictories
      </text>
      <text x="58" y="158" textAnchor="middle" {...tiny} transform="rotate(-90 58 158)">
        subalterns
      </text>
      <text x="424" y="158" textAnchor="middle" {...tiny} transform="rotate(90 424 158)">
        subalterns
      </text>
      <text x="240" y="170" textAnchor="middle" {...tiny}>
        exactly one is true
      </text>
    </svg>
  );
}

function KantGrid() {
  const cell = (x: number, y: number, fill: string, head: string, ex: string[], note: string, stroke = INK) => (
    <g>
      <rect x={x} y={y} width="170" height="96" fill={PAPER} stroke="none" />
      <rect x={x} y={y} width="170" height="96" fill={fill} opacity="0.45" stroke={stroke} strokeWidth={stroke === INK ? 1.6 : 2.6} filter="url(#rough)" />
      <text x={x + 85} y={y + 24} textAnchor="middle" {...label} fill={stroke}>
        {head}
      </text>
      {ex.map((t, i) => (
        <text key={t} x={x + 85} y={y + 46 + i * 14} textAnchor="middle" {...small}>
          {t}
        </text>
      ))}
      <text x={x + 85} y={y + 86} textAnchor="middle" {...tiny}>
        {note}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 470 280" width="540" role="img" aria-label="Kant's grid of judgements: analytic a priori, synthetic a posteriori, synthetic a priori, and the empty analytic a posteriori">
      <text x="200" y="30" textAnchor="middle" {...label}>
        a priori
      </text>
      <text x="370" y="30" textAnchor="middle" {...label}>
        a posteriori
      </text>
      <text x="56" y="100" textAnchor="middle" {...label}>
        analytic
      </text>
      <text x="56" y="196" textAnchor="middle" {...label}>
        synthetic
      </text>
      {cell(115, 50, 'url(#hatch-light)', 'analytic a priori', ['“All bachelors', 'are unmarried”'], 'true by meaning')}
      {cell(285, 50, PAPER, '(empty)', ['none, says Kant'], 'meaning needs no experience')}
      {cell(115, 146, 'url(#hatch-burgundy)', 'synthetic a priori', ['“7 + 5 = 12”', '“every event has a cause”'], 'Kant: supplied by the mind', BURG)}
      {cell(285, 146, 'url(#hatch-sage)', 'synthetic a posteriori', ['“Water boils', 'at 100 °C”'], 'learned by experience')}
      <text x="235" y="268" textAnchor="middle" {...tiny} fill={BURG}>
        Hume allowed only analytic a priori and synthetic a posteriori; Kant argued maths and causality fill the burgundy box.
      </text>
    </svg>
  );
}

function DialecticTriad() {
  return (
    <svg viewBox="0 0 480 300" width="540" role="img" aria-label="Dialectic: a position passes into its opposite, both are taken up in a richer unity, which becomes a new starting point, rising in a spiral">
      <ArrowDefs />
      <Box x={40} y={220} w={130} h={46} lines={['being', '(a position)']} fill="url(#hatch-light)" />
      <Box x={310} y={220} w={130} h={46} lines={['nothing', '(its opposite)']} fill="url(#hatch-light)" />
      <Box x={170} y={120} w={140} h={50} lines={['becoming', '(sublated unity)']} fill="url(#hatch-sage)" />
      <Box x={200} y={22} w={170} h={46} lines={['determinate being', '(new starting point)']} fill="url(#hatch-light)" />
      <Arrow d="M172 243 H306" />
      <Arrow d="M110 220 C120 180 150 160 168 150" />
      <Arrow d="M372 220 C360 180 330 160 312 150" />
      <Arrow d="M250 120 C256 100 266 84 276 70" color={BURG} />
      <text x="240" y="236" textAnchor="middle" {...tiny}>
        passes into
      </text>
      <text x="20" y="150" {...tiny}>
        cancelled,
      </text>
      <text x="20" y="162" {...tiny}>
        preserved,
      </text>
      <text x="20" y="174" {...tiny}>
        raised up
      </text>
      <text x="392" y="96" {...label} fill={BURG}>
        Aufhebung
      </text>
    </svg>
  );
}

function ShipTheseus() {
  const hull = (x: number, fills: string[]) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 160 L20 200 H160 L180 160 Z" fill="none" stroke={INK} strokeWidth="2.2" />
      {fills.map((f, i) => (
        <rect key={i} x={14 + i * 19} y="164" width="17" height="32" fill={f} stroke={INK} strokeWidth="0.8" />
      ))}
      <path d="M90 160 V60" stroke={INK} strokeWidth="2.4" />
      <path d="M92 66 L150 140 H92 Z" fill="url(#hatch-light)" stroke={INK} strokeWidth="1.6" />
      <path d="M88 74 L40 140 H88 Z" fill="url(#hatch-light)" stroke={INK} strokeWidth="1.6" />
    </g>
  );
  const old = 'url(#crosshatch)';
  const fresh = PAPER;
  return (
    <svg viewBox="0 0 520 290" width="580" role="img" aria-label="Ship of Theseus: the original ship with old planks, the same ship with every plank replaced, and a second ship rebuilt from the old planks">
      <g filter="url(#rough)">
        {hull(10, Array(8).fill(old))}
        {hull(330, Array(8).fill(fresh))}
        <g transform="translate(170 70) scale(0.62)">{hull(0, Array(8).fill(old))}</g>
        <path d="M0 220 Q130 210 260 220 T520 220" stroke={INK} strokeWidth="1.2" fill="none" />
        <path d="M200 194 C250 182 290 182 330 190" stroke={BURG} strokeWidth="1.6" fill="none" strokeDasharray="5 4" />
      </g>
      <text x="100" y="246" textAnchor="middle" {...label}>
        the ship in 400 BCE
      </text>
      <text x="420" y="246" textAnchor="middle" {...label}>
        every plank replaced
      </text>
      <text x="226" y="60" textAnchor="middle" {...label} fill={BURG}>
        rebuilt from old planks
      </text>
      <text x="260" y="276" textAnchor="middle" {...small}>
        Which is the ship of Theseus? Continuity of form says the right; sameness of matter says the middle.
      </text>
      <rect x="20" y="20" width="12" height="12" fill={old} stroke={INK} strokeWidth="0.8" />
      <text x="38" y="30" {...tiny}>
        original plank
      </text>
      <rect x="20" y="38" width="12" height="12" fill={fresh} stroke={INK} strokeWidth="0.8" />
      <text x="38" y="48" {...tiny}>
        new plank
      </text>
    </svg>
  );
}

function JtbVenn() {
  return (
    <svg viewBox="0 0 460 320" width="520" role="img" aria-label="Venn diagram of truth, belief and justification; knowledge in the triple overlap, with a Gettier case marked inside it">
      <g fill="none" stroke={INK} filter="url(#rough)">
        <circle cx="170" cy="120" r="88" fill="url(#hatch-light)" strokeWidth="2" opacity="0.9" />
        <circle cx="290" cy="120" r="88" fill="url(#hatch-sage)" strokeWidth="2" opacity="0.6" />
        <circle cx="230" cy="208" r="88" fill="url(#hatch-fine)" strokeWidth="2" opacity="0.6" />
        <path d="M230 98 C258 118 262 150 252 176 C238 186 222 186 208 176 C198 150 202 118 230 98 Z" fill="url(#hatch-burgundy)" strokeWidth="1.4" />
        <circle cx="244" cy="160" r="5" fill={PAPER} stroke={INK} strokeWidth="1.4" />
      </g>
      <text x="120" y="84" textAnchor="middle" {...label}>
        true
      </text>
      <text x="340" y="84" textAnchor="middle" {...label}>
        believed
      </text>
      <text x="230" y="270" textAnchor="middle" {...label}>
        justified
      </text>
      <rect x="210" y="118" width="34" height="18" rx="3" fill={PAPER} stroke={BURG} strokeWidth="1" />
      <text x="227" y="131" textAnchor="middle" {...small} fill={BURG} fontWeight={700}>
        JTB
      </text>
      <path d="M249 160 L360 228" stroke={INK} strokeWidth="0.8" />
      <text x="364" y="232" {...small}>
        Gettier case:
      </text>
      <text x="364" y="246" {...tiny}>
        inside JTB,
      </text>
      <text x="364" y="258" {...tiny}>
        yet not knowledge
      </text>
      <text x="230" y="312" textAnchor="middle" {...tiny}>
        Plato’s Theaetetus to Gettier (1963): is the overlap enough?
      </text>
    </svg>
  );
}

function MindBody() {
  const panel = (x: number, title: string) => (
    <text x={x + 75} y="28" textAnchor="middle" {...label}>
      {title}
    </text>
  );
  const head = (x: number, y: number, fill: string) => (
    <g>
      <path d={`M${x} ${y + 60} C${x - 30} ${y + 60} ${x - 34} ${y + 10} ${x} ${y} C${x + 34} ${y + 10} ${x + 30} ${y + 60} ${x} ${y + 60}`} fill={fill} stroke={INK} strokeWidth="1.8" />
      <path d={`M${x - 12} ${y + 24} c6 -8 18 -8 24 0 c-6 8 -18 8 -24 0`} stroke={INK} strokeWidth="0.9" fill="none" />
    </g>
  );
  return (
    <svg viewBox="0 0 480 280" width="560" role="img" aria-label="Three theories of mind: dualism with a separate mind interacting with the brain, identity theory with mind and brain as one, functionalism with one role filled by brain, octopus nerves or silicon chip">
      <ArrowDefs />
      {panel(5, 'dualism')}
      {panel(165, 'identity theory')}
      {panel(325, 'functionalism')}
      <g filter="url(#rough)">
        {/* dualism */}
        <ellipse cx="80" cy="80" rx="40" ry="24" fill="url(#stipple)" stroke={BURG} strokeWidth="1.8" strokeDasharray="5 3" />
        {head(80, 150, 'url(#hatch)')}
        <path d="M70 104 V146 M90 146 V104" stroke={INK} strokeWidth="1.4" markerEnd="url(#phil-arrow)" />
        {/* identity */}
        {head(240, 110, 'url(#hatch-burgundy)')}
        <text x="240" y="196" textAnchor="middle" {...tiny}>
          pain = C-fibres firing
        </text>
        {/* functionalism */}
        <rect x="352" y="60" width="96" height="40" rx="8" fill="url(#hatch-sage)" stroke={INK} strokeWidth="1.8" />
        {head(362, 160, 'url(#hatch)')}
        <path d="M400 176 c-6 20 -16 30 -10 44 M410 176 c4 20 12 30 6 44 M405 176 v46" stroke={INK} strokeWidth="1.4" fill="none" />
        <rect x="428" y="170" width="34" height="34" fill="url(#crosshatch)" stroke={INK} strokeWidth="1.4" />
        <path d="M376 100 L364 156 M400 100 V170 M424 100 L442 168" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
      </g>
      <text x="80" y="84" textAnchor="middle" {...tiny} fill={BURG}>
        mind
      </text>
      <text x="80" y="228" textAnchor="middle" {...tiny}>
        brain
      </text>
      <text x="400" y="85" textAnchor="middle" {...tiny}>
        the pain role
      </text>
      <text x="400" y="240" textAnchor="middle" {...tiny}>
        brain · octopus · chip
      </text>
      <text x="80" y="262" textAnchor="middle" {...small}>
        two substances interact
      </text>
      <text x="240" y="262" textAnchor="middle" {...small}>
        one thing, two names
      </text>
      <text x="400" y="262" textAnchor="middle" {...small}>
        one role, many realisers
      </text>
    </svg>
  );
}

function Trolley() {
  const person = (x: number, y: number, fill = 'url(#hatch)') => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="6" fill={fill} stroke={INK} strokeWidth="1.2" />
      <path d={`M${x} ${y + 6} v14 M${x - 7} ${y + 12} h14 M${x} ${y + 20} l-5 9 M${x} ${y + 20} l5 9`} stroke={INK} strokeWidth="1.3" />
    </g>
  );
  return (
    <svg viewBox="0 0 520 300" width="580" role="img" aria-label="Trolley problem: a runaway trolley heading towards five people, a lever that diverts it to a side track with one person, and a footbridge above with a large man">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* main track */}
        <path d="M10 220 H500 M10 232 H500" strokeWidth="1.8" />
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${16 + i * 20} 216 v20`} strokeWidth="1" />
        ))}
        {/* side track */}
        <path d="M200 226 C260 226 300 180 360 168 H500 M210 238 C270 238 306 192 366 180 H500" strokeWidth="1.6" />
        {/* trolley */}
        <rect x="40" y="184" width="70" height="34" rx="4" fill="url(#hatch-burgundy)" strokeWidth="2" />
        <circle cx="58" cy="222" r="6" fill={PAPER} strokeWidth="1.4" />
        <circle cx="94" cy="222" r="6" fill={PAPER} strokeWidth="1.4" />
        <path d="M112 196 h20 M112 204 h28 M112 212 h18" strokeWidth="1" />
        {/* lever */}
        <path d="M200 260 L214 238" strokeWidth="2.4" />
        <circle cx="200" cy="262" r="4" fill={INK} />
        {/* footbridge */}
        <path d="M260 120 H360 M260 128 H360 M268 128 V220 M352 128 V220" strokeWidth="1.8" />
      </g>
      {[400, 418, 436, 454, 472].map((x) => person(x, 186))}
      {person(440, 134, 'url(#hatch-sage)')}
      {person(310, 90, 'url(#hatch-light)')}
      <text x="436" y="252" textAnchor="middle" {...small}>
        five
      </text>
      <text x="470" y="128" textAnchor="middle" {...small}>
        one
      </text>
      <text x="200" y="284" textAnchor="middle" {...label}>
        the switch
      </text>
      <text x="310" y="74" textAnchor="middle" {...label}>
        the footbridge
      </text>
      <text x="74" y="174" textAnchor="middle" {...tiny} fill={BURG}>
        runaway trolley
      </text>
      <text x="20" y="30" {...small}>
        Switch: most say permitted. Push: most say forbidden.
      </text>
      <text x="20" y="46" {...tiny}>
        Foot (1967), Thomson (1976, 1985).
      </text>
    </svg>
  );
}

function VeilOfIgnorance() {
  return (
    <svg viewBox="0 0 500 340" width="560" role="img" aria-label="Veil of ignorance: choosers above a hatched veil cannot see which position in the society below will be theirs">
      <g fill="none" stroke={INK} strokeLinecap="round" filter="url(#rough)">
        {/* choosers */}
        {[150, 210, 270, 330].map((x) => (
          <g key={x}>
            <circle cx={x} cy="52" r="10" fill="url(#hatch-light)" strokeWidth="1.4" />
            <path d={`M${x} 62 v24 M${x - 10} 72 h20`} strokeWidth="1.6" />
          </g>
        ))}
        <ellipse cx="240" cy="66" rx="140" ry="40" strokeWidth="1" strokeDasharray="4 4" />
        {/* veil */}
        <path d="M30 120 C120 108 200 132 260 120 C330 106 400 132 470 118 L470 140 C400 154 330 128 260 142 C200 154 120 130 30 142 Z" fill="url(#hatch-burgundy)" strokeWidth="1.6" opacity="0.9" />
        {/* society bars */}
        {[
          [70, 70],
          [150, 48],
          [230, 34],
          [310, 24],
          [390, 16],
        ].map(([x, h]) => (
          <rect key={x} x={x} y={290 - h * 1.3} width="48" height={h * 1.3} fill="url(#hatch-sage)" strokeWidth="1.6" />
        ))}
        <path d="M40 290 H460" strokeWidth="1.8" />
      </g>
      <text x="240" y="16" textAnchor="middle" {...label}>
        the original position
      </text>
      <text x="250" y="168" textAnchor="middle" {...label} fill={BURG}>
        veil of ignorance
      </text>
      <text x="250" y="184" textAnchor="middle" {...tiny}>
        you do not know your class, sex, talents, race or idea of the good
      </text>
      <text x="94" y="306" textAnchor="middle" {...tiny}>
        best-off
      </text>
      <text x="414" y="306" textAnchor="middle" {...tiny}>
        worst-off
      </text>
      <text x="250" y="330" textAnchor="middle" {...small}>
        Rawls: judge a society by its worst-off position
      </text>
    </svg>
  );
}

function PhilosophersTimeline() {
  // Years from −650 to 2000 mapped to 30…490.
  const X = (y: number) => 30 + ((y + 650) / 2650) * 460;
  const eras: [number, number, string, string][] = [
    [-650, 500, 'ancient', 'url(#hatch-light)'],
    [500, 1450, 'medieval & Islamic', 'url(#hatch-sage)'],
    [1450, 1800, 'early modern', 'url(#hatch-fine)'],
    [1800, 2000, 'modern', 'url(#hatch-burgundy)'],
  ];
  const marks: [number, string, number][] = [
    [-624, 'Thales', 0],
    [-551, 'Confucius', 1],
    [-469, 'Socrates', 2],
    [-384, 'Aristotle', 3],
    [354, 'Augustine', 0],
    [980, 'Ibn Sina', 1],
    [1225, 'Aquinas', 2],
    [1596, 'Descartes', 3],
    [1724, 'Kant', 0],
    [1844, 'Nietzsche', 1],
    [1889, 'Wittgenstein', 2],
    [1921, 'Rawls', 3],
  ];
  return (
    <svg viewBox="0 0 520 260" width="580" role="img" aria-label="Timeline of philosophy from 650 BCE to 2000 CE with eras and selected philosophers">
      <g filter="url(#rough)">
        {eras.map(([a, b, , fill]) => (
          <rect key={a} x={X(a)} y="120" width={X(b) - X(a)} height="22" fill={fill} stroke={INK} strokeWidth="1.4" />
        ))}
        <path d={`M${X(0)} 112 V150`} stroke={BURG} strokeWidth="1.6" strokeDasharray="3 2" />
      </g>
      {eras.map(([a, b, name]) => (
        <text key={name} x={(X(a) + X(b)) / 2} y="164" textAnchor="middle" {...tiny}>
          {name}
        </text>
      ))}
      {marks.map(([y, name, row]) => {
        const above = row % 2 === 0;
        const ty = above ? 100 - (row / 2) * 26 : 186 + ((row - 1) / 2) * 26;
        return (
          <g key={name}>
            <path d={`M${X(y)} ${above ? 118 : 144} L${X(y)} ${above ? ty + 4 : ty - 12}`} stroke={INK} strokeWidth="0.7" />
            <circle cx={X(y)} cy={above ? 120 : 142} r="2.4" fill={INK} />
            <text x={X(y)} y={ty} textAnchor="middle" {...small}>
              {name}
            </text>
          </g>
        );
      })}
      <text x={X(0)} y="104" textAnchor="middle" {...tiny} fill={BURG}>
        0
      </text>
      <text x="30" y="250" {...tiny}>
        650 BCE
      </text>
      <text x="490" y="250" textAnchor="end" {...tiny}>
        2000 CE
      </text>
      <text x="260" y="24" textAnchor="middle" {...label}>
        a timeline of philosophers
      </text>
    </svg>
  );
}

const MAP: Partial<Record<FigureKey, () => JSX.Element>> = {
  'branches-tree': BranchesTree,
  'argument-map': ArgumentMap,
  'cave-allegory': CaveAllegory,
  'square-of-opposition': SquareOfOpposition,
  'kant-grid': KantGrid,
  'dialectic-triad': DialecticTriad,
  'ship-theseus': ShipTheseus,
  'jtb-venn': JtbVenn,
  'mind-body': MindBody,
  trolley: Trolley,
  'veil-of-ignorance': VeilOfIgnorance,
  'philosophers-timeline': PhilosophersTimeline,
};

/** Returns a philosophy plate, or null if the key is not one of them. */
export function PhilFigure({ figure }: { figure: FigureKey }) {
  const C = MAP[figure];
  return C ? <C /> : null;
}

export const PHIL_FIGURE_KEYS = Object.keys(MAP) as FigureKey[];

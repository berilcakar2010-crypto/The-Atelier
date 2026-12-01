/**
 * Shared SVG definitions for the engraving style: hatching, cross-hatching,
 * stipple and a "hand-drawn" displacement filter. Mounted once at the app
 * root; every illustration references these ids.
 */
export function EngravingDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#292723" strokeWidth="0.9" />
        </pattern>
        <pattern id="hatch-fine" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="3.2" stroke="#292723" strokeWidth="0.6" />
        </pattern>
        <pattern id="hatch-light" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#292723" strokeWidth="0.55" opacity="0.7" />
        </pattern>
        <pattern id="crosshatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="4.5" stroke="#292723" strokeWidth="0.9" />
          <line x1="0" y1="0" x2="4.5" y2="0" stroke="#292723" strokeWidth="0.7" />
        </pattern>
        <pattern id="hatch-burgundy" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#74313D" strokeWidth="1.1" />
        </pattern>
        <pattern id="hatch-camel" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#C4A47C" strokeWidth="1.4" />
        </pattern>
        <pattern id="hatch-sage" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#858B72" strokeWidth="1.2" />
        </pattern>
        <pattern id="stipple" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" fill="#292723" />
          <circle cx="4.5" cy="3.2" r="0.55" fill="#292723" />
          <circle cx="2.4" cy="5.6" r="0.6" fill="#292723" />
          <circle cx="6" cy="6.3" r="0.45" fill="#292723" />
        </pattern>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="rough-strong" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <marker id="arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9" fill="none" stroke="#292723" strokeWidth="1.4" />
        </marker>
        <marker id="arrow-burgundy" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9" fill="none" stroke="#74313D" strokeWidth="1.6" />
        </marker>
      </defs>
    </svg>
  );
}

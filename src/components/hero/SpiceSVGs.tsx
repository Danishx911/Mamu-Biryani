// ─── Spice SVG Components ─────────────────────────────────────────────────────
// Each spice is drawn as a proper SVG path — no emojis.

export function StarAnise({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <g transform="translate(40,40)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <ellipse cx="0" cy="-18" rx="3.5" ry="9" fill="#8B5023" opacity="0.9" />
            <circle cx="0" cy="-26" r="3" fill="#6B3810" />
          </g>
        ))}
        <circle cx="0" cy="0" r="5" fill="#6B3810" />
        <circle cx="0" cy="0" r="2.5" fill="#4A2508" />
      </g>
    </svg>
  );
}

export function CardamomPod({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <ellipse cx="20" cy="32" rx="12" ry="18" fill="#5A7040" opacity="0.85" />
      <ellipse cx="20" cy="32" rx="7" ry="12" fill="#4A6030" opacity="0.5" />
      <line x1="20" y1="14" x2="20" y2="8"  stroke="#7A9060" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="20" y1="20" x2="20" y2="44" stroke="#3A5020" strokeWidth="1.5" opacity={0.6} />
      <line x1="13" y1="26" x2="27" y2="26" stroke="#3A5020" strokeWidth="1"   opacity={0.4} />
      <line x1="12" y1="32" x2="28" y2="32" stroke="#3A5020" strokeWidth="1"   opacity={0.4} />
      <line x1="13" y1="38" x2="27" y2="38" stroke="#3A5020" strokeWidth="1"   opacity={0.4} />
    </svg>
  );
}

export function BayLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M30 95 C10 70 5 45 15 25 C20 14 30 8 30 8 C30 8 40 14 45 25 C55 45 50 70 30 95Z"
        fill="#4A6830" opacity="0.85"
      />
      <line x1="30" y1="12" x2="30" y2="90" stroke="#2A4818" strokeWidth="1.5" opacity={0.7} />
      <path d="M30 30 C22 32 18 38 20 44" stroke="#2A4818" strokeWidth="1" fill="none" opacity={0.5} />
      <path d="M30 30 C38 32 42 38 40 44" stroke="#2A4818" strokeWidth="1" fill="none" opacity={0.5} />
      <path d="M30 50 C20 52 16 60 18 66" stroke="#2A4818" strokeWidth="1" fill="none" opacity={0.5} />
      <path d="M30 50 C40 52 44 60 42 66" stroke="#2A4818" strokeWidth="1" fill="none" opacity={0.5} />
    </svg>
  );
}

export function CinnamonStick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="1" y="1" width="16" height="78" rx="8" fill="#7A4018" opacity="0.8" />
      <line x1="9" y1="5"  x2="9" y2="75" stroke="#9A6030" strokeWidth="1.5" opacity={0.5} />
      <line x1="4" y1="18" x2="14" y2="18" stroke="#9A6030" strokeWidth="1"   opacity={0.3} />
      <line x1="3" y1="32" x2="15" y2="32" stroke="#9A6030" strokeWidth="1"   opacity={0.3} />
      <line x1="3" y1="46" x2="15" y2="46" stroke="#9A6030" strokeWidth="1"   opacity={0.3} />
      <line x1="4" y1="60" x2="14" y2="60" stroke="#9A6030" strokeWidth="1"   opacity={0.3} />
    </svg>
  );
}

export function Peppercorns({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="14" cy="18" r="9"   fill="#2A1808" opacity="0.9" />
      <circle cx="14" cy="18" r="5"   fill="#1A0E04" />
      <circle cx="14" cy="18" r="2"   fill="#3A2010" opacity="0.6" />
      <circle cx="34" cy="14" r="8"   fill="#2A1808" opacity="0.85" />
      <circle cx="34" cy="14" r="4.5" fill="#1A0E04" />
      <circle cx="25" cy="34" r="9"   fill="#2A1808" opacity="0.9" />
      <circle cx="25" cy="34" r="5"   fill="#1A0E04" />
      <circle cx="25" cy="34" r="2"   fill="#3A2010" opacity="0.6" />
    </svg>
  );
}

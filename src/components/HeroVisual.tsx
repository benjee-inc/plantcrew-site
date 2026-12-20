export function HeroVisual() {
  return (
    <figure className="hero-visual">
      <svg
        viewBox="0 0 640 480"
        role="img"
        aria-label="Technical drawing of cut plastic sheet, rod, bar, and tube blanks with saw-cut tolerance callouts"
      >
        <rect width="640" height="480" fill="#171a1d" />
        <g stroke="#2a2f34" strokeWidth="1">
          {Array.from({ length: 17 }, (_, i) => (
            <line key={`v${i}`} x1={40 * i} y1="0" x2={40 * i} y2="480" />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={40 * i} x2="640" y2={40 * i} />
          ))}
        </g>

        <text x="36" y="36" fill="#f0b429" fontFamily="IBM Plex Sans, sans-serif" fontSize="13">
          DELRIN SHEET · 12&quot; × 18&quot;
        </text>
        <rect x="36" y="48" width="268" height="168" fill="#efe6c9" stroke="#f0b429" strokeWidth="2" />
        <rect x="50" y="62" width="240" height="140" fill="none" stroke="#8a7a4a" strokeDasharray="5 4" />
        <line x1="36" y1="232" x2="304" y2="232" stroke="#f0b429" />
        <line x1="36" y1="226" x2="36" y2="238" stroke="#f0b429" />
        <line x1="304" y1="226" x2="304" y2="238" stroke="#f0b429" />
        <text x="132" y="252" fill="#f7f5f0" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          18.000 ± 1/16
        </text>
        <line x1="320" y1="48" x2="320" y2="216" stroke="#f0b429" />
        <line x1="314" y1="48" x2="326" y2="48" stroke="#f0b429" />
        <line x1="314" y1="216" x2="326" y2="216" stroke="#f0b429" />
        <text x="330" y="136" fill="#f7f5f0" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          12.000
        </text>

        <text x="400" y="36" fill="#f0b429" fontFamily="IBM Plex Sans, sans-serif" fontSize="13">
          NYLON ROD
        </text>
        <rect x="430" y="62" width="72" height="168" fill="#1c1d1f" stroke="#d9d3c5" strokeWidth="2" />
        <ellipse cx="466" cy="62" rx="36" ry="14" fill="#2a2c2f" stroke="#d9d3c5" strokeWidth="2" />
        <ellipse cx="466" cy="230" rx="36" ry="14" fill="#111315" stroke="#d9d3c5" strokeWidth="2" />
        <text x="400" y="268" fill="#d5dbe0" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          Ø 2.000 × 24&quot;
        </text>

        <text x="36" y="292" fill="#f0b429" fontFamily="IBM Plex Sans, sans-serif" fontSize="13">
          UHMW BAR
        </text>
        <rect x="36" y="304" width="210" height="52" fill="#f4f6f2" stroke="#c9d0c4" strokeWidth="2" />
        <text x="36" y="376" fill="#d5dbe0" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          1.000 × 2.000 × 18&quot;
        </text>

        <text x="280" y="292" fill="#f0b429" fontFamily="IBM Plex Sans, sans-serif" fontSize="13">
          PTFE TUBE
        </text>
        <rect x="292" y="328" width="120" height="48" fill="#f7f7f4" stroke="#cfcfc8" strokeWidth="2" />
        <ellipse cx="292" cy="352" rx="16" ry="24" fill="#ffffff" stroke="#cfcfc8" strokeWidth="2" />
        <ellipse cx="292" cy="352" rx="8" ry="12" fill="#171a1d" stroke="#cfcfc8" strokeWidth="2" />
        <ellipse cx="412" cy="352" rx="16" ry="24" fill="#ecece6" stroke="#cfcfc8" strokeWidth="2" />
        <text x="280" y="400" fill="#d5dbe0" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          OD 2.000 · ID 1.000
        </text>

        <text x="460" y="292" fill="#f0b429" fontFamily="IBM Plex Sans, sans-serif" fontSize="13">
          POLYCARBONATE
        </text>
        <rect x="460" y="304" width="144" height="88" fill="#d7e6ee" stroke="#7aa0b3" strokeWidth="2" />
        <text x="478" y="354" fill="#1d333d" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          CLEAR SHEET
        </text>

        <text x="36" y="452" fill="#8d949a" fontFamily="IBM Plex Sans, sans-serif" fontSize="12">
          SAW-CUT BLANKS · ±1/16&quot; · READY FOR CNC
        </text>
      </svg>
      <figcaption className="visual-caption">
        Cut sheet, rod, bar, and tube blanks with a ±1/16 inch saw-cut tolerance
      </figcaption>
    </figure>
  );
}

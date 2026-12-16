export function NotFoundIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={`select-none ${className}`} aria-hidden>
      {/* Background strokes: parallel diagonals in three sizes */}
      <g
        className="fill-none stroke-border/10 motion-safe:animate-pulse"
        strokeLinecap="round"
      >
        <path d="M90 250L250 90" strokeWidth={6} />
        <path d="M212 328L248 292" strokeWidth={4} />
        <path d="M304 306L336 274" strokeWidth={4} />
      </g>
      <g
        className="fill-none stroke-border/30 motion-safe:animate-pulse"
        strokeLinecap="round"
        style={{ animationDelay: ".3s" }}
      >
        <path d="M190 280L320 150" strokeWidth={6} />
        <path d="M144 126L196 74" strokeWidth={5} />
        <path d="M85 325L125 285" strokeWidth={4} />
      </g>
      <g
        className="fill-none stroke-border/40 motion-safe:animate-pulse"
        strokeLinecap="round"
        style={{ animationDelay: ".6s" }}
      >
        <path d="M78 122L122 78" strokeWidth={5} />
        <path d="M66 204L94 176" strokeWidth={4} />
        <path d="M308 232L352 188" strokeWidth={5} />
      </g>

      {/* Background dots */}
      <g className="fill-orange-accent opacity-60">
        <circle cx="230" cy="60" r="3" />
        <circle cx="60" cy="104" r="3" />
        <circle cx="110" cy="342" r="3" />
        <circle cx="300" cy="100" r="3" />
      </g>
      <g className="fill-yellow-accent opacity-60">
        <circle cx="214" cy="38" r="2.5" />
        <circle cx="230" cy="300" r="3" />
        <circle cx="60" cy="296" r="3" />
        <circle cx="352" cy="126" r="3" />
      </g>
      <g className="fill-red-accent opacity-60">
        <circle cx="100" cy="60" r="2.5" />
        <circle cx="170" cy="296" r="3" />
        <circle cx="270" cy="60" r="2.5" />
        <circle cx="290" cy="280" r="2.5" />
      </g>
      <g className="fill-border opacity-50">
        <circle cx="130" cy="70" r="2" />
        <circle cx="210" cy="100" r="2" />
        <circle cx="90" cy="270" r="2" />
        <circle cx="190" cy="250" r="2" />
      </g>

      {/* User computer */}
      <g
        className="fill-none stroke-border"
        strokeWidth={3}
        strokeLinecap="round"
      >
        <path d="M72 221V240" />
        <path d="M52 241H92" />
      </g>
      <rect
        x="28"
        y="159"
        width="88"
        height="62"
        rx="8"
        className="fill-surface stroke-border stroke-1"
      />
      <rect
        x="37"
        y="168"
        width="70"
        height="44"
        rx="4"
        className="fill-bg/60"
      />
      <g
        className="fill-none stroke-text-muted/50"
        strokeWidth={4}
        strokeLinecap="round"
      >
        <path d="M47 183H86" />
        <path d="M47 196H70" />
      </g>

      {/* Server */}
      {[150, 178, 206].map((y) => (
        <g key={y}>
          <rect
            x="290"
            y={y}
            width="82"
            height="24"
            rx="6"
            className="fill-surface stroke-border stroke-1"
          />
          <circle cx="304" cy={y + 12} r="3.5" className="fill-green-accent" />
          <path
            d={`M320 ${y + 12}H356`}
            strokeWidth={4}
            strokeLinecap="round"
            className={`stroke-green-accent`}
          />
        </g>
      ))}

      {/* Dashed track between both computers */}
      <path
        d="M128 190H278"
        strokeDasharray="3 6"
        strokeLinecap="round"
        className="fill-none stroke-text-muted/40 stroke-1"
      />

      {/* Request line: fills halfway and stops */}
      <path
        d="M128 190H203"
        pathLength={100}
        strokeDasharray={100}
        strokeWidth={4}
        strokeLinecap="round"
        className="fill-none stroke-border motion-safe:animate-draw-line"
      />

      {/* X blocking the way */}
      <g className="origin-center transform-fill motion-safe:animate-pop-x">
        <path
          d="M194 180L212 200M212 180L194 200"
          strokeWidth={5}
          strokeLinecap="round"
          className="fill-none stroke-red-accent"
        />
      </g>
    </svg>
  );
}

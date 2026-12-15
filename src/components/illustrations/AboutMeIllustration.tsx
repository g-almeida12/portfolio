export function AboutMeIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      {/* Diagonal accents */}
      <g className="fill-none stroke-orange-accent" strokeLinecap="round">
        <path d="M250 72L282 40" strokeWidth={7} />
      </g>
      <g className="fill-none stroke-yellow-accent" strokeLinecap="round">
        <path d="M118 68L142 44" strokeWidth={5} />
      </g>
      <g className="fill-none stroke-red-accent" strokeLinecap="round">
        <path d="M38 196L58 176" strokeWidth={6} />
      </g>

      {/* Main code & systems window */}
      <rect
        x="68"
        y="84"
        width="264"
        height="172"
        rx="14"
        className="fill-surface stroke-border stroke-1"
      />
      <path d="M68 112H332" className="stroke-border stroke-1" />
      <circle cx="88" cy="98" r="3.5" className="fill-red-accent" />
      <circle cx="102" cy="98" r="3.5" className="fill-orange-accent" />
      <circle cx="116" cy="98" r="3.5" className="fill-yellow-accent" />

      {/* Highlighted active line in editor */}
      <rect
        x="80"
        y="184"
        width="240"
        height="22"
        rx="5"
        className="fill-border/15"
      />

      {/* Code lines */}
      <g className="fill-none stroke-4" strokeLinecap="round">
        <path d="M88 134H118" className="stroke-orange-accent" />
        <path d="M128 134H204" className="stroke-text-muted/50" />

        <path d="M104 154H134" className="stroke-yellow-accent" />
        <path d="M144 154H236" className="stroke-text-muted/50" />

        <path d="M104 174H174" className="stroke-text-muted/50" />
        <path d="M184 174H214" className="stroke-red-accent" />

        <path d="M104 195H130" className="stroke-text-muted/50" />
      </g>

      {/* Cursor blinking crisply in place */}
      <line
        x1="135"
        y1="188"
        x2="135"
        y2="202"
        strokeLinecap="round"
        className="stroke-text stroke-2"
      >
        <animate
          attributeName="opacity"
          values="1;0"
          keyTimes="0;0.5"
          calcMode="discrete"
          dur="1.1s"
          repeatCount="indefinite"
        />
      </line>

      {/* Palette swatches inside editor */}
      <circle cx="298" cy="142" r="7" className="fill-yellow-accent" />
      <circle cx="298" cy="168" r="7" className="fill-orange-accent" />
      <circle cx="298" cy="194" r="7" className="fill-red-accent" />

      {/* Connectors to lower card */}
      <path
        d="M140 256V280"
        strokeDasharray="3 5"
        className="fill-none stroke-text-muted/50 stroke-1"
      />
      <path
        d="M260 256V280"
        strokeDasharray="3 5"
        className="fill-none stroke-text-muted/50 stroke-1"
      />

      {/* Lower modular card */}
      <rect
        x="88"
        y="280"
        width="224"
        height="72"
        rx="12"
        className="fill-surface stroke-border stroke-1"
      />

      {/* Step 1: API */}
      <rect
        x="98"
        y="290"
        width="56"
        height="34"
        rx="6"
        className="fill-surface stroke-text-muted/60 stroke-1"
      />
      <path
        d="M108 302H142M108 313H132"
        strokeLinecap="round"
        className="stroke-text-muted/50 stroke-2"
      />
      <text
        x="126"
        y="345"
        textAnchor="middle"
        className="fill-text-muted text-[10px] font-medium tracking-wide"
      >
        API
      </text>

      {/* Step 2: Core */}
      <rect
        x="174"
        y="290"
        width="52"
        height="34"
        rx="6"
        className="fill-surface stroke-orange-accent/70 stroke-1"
      />
      <circle cx="200" cy="307" r="5.5" className="fill-yellow-accent">
        <animate
          attributeName="r"
          values="5;6.5;5"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      <text
        x="200"
        y="345"
        textAnchor="middle"
        className="fill-orange-accent text-[10px] font-medium tracking-wide"
      >
        Core
      </text>

      {/* Step 3: UI */}
      <rect
        x="246"
        y="290"
        width="56"
        height="34"
        rx="6"
        className="fill-surface stroke-text-muted/60 stroke-1"
      />
      <path
        d="M256 302H290M256 313H278"
        strokeLinecap="round"
        className="stroke-text-muted/50 stroke-2"
      />
      <text
        x="274"
        y="345"
        textAnchor="middle"
        className="fill-text-muted text-[10px] font-medium tracking-wide"
      >
        UI
      </text>

      {/* Connectors between steps */}
      <path
        d="M154 307H174M226 307H246"
        className="fill-none stroke-text-muted/50 stroke-1"
      />
    </svg>
  );
}

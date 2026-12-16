export function HeaderIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={`select-none ${className}`}>
      <defs>
        <clipPath id="hero-planet">
          <circle cx="200" cy="200" r="70" />
        </clipPath>

        {/* Lower half in the tilted space: what sits in front of the planet */}
        <clipPath id="hero-front">
          <rect x="0" y="200" width="400" height="200" />
        </clipPath>
      </defs>

      {/* Stars */}
      <g className="fill-text-muted">
        <circle cx="40" cy="70" r="1.5" className="opacity-60" />
        <circle cx="95" cy="30" r="1" className="opacity-50" />
        <circle cx="330" cy="50" r="2" className="opacity-70" />
        <circle cx="372" cy="115" r="1.5" className="opacity-50" />
        <circle cx="383" cy="250" r="1.5" className="opacity-60" />
        <circle cx="345" cy="335" r="2" className="opacity-70" />
        <circle cx="210" cy="388" r="1.5" className="opacity-50" />
        <circle cx="120" cy="360" r="1" className="opacity-60" />
        <circle cx="55" cy="300" r="2" className="opacity-60" />
        <circle cx="22" cy="215" r="1" className="opacity-50" />
        <circle cx="68" cy="150" r="1.5" className="opacity-50" />
        <circle cx="262" cy="32" r="1" className="opacity-60" />

        {/* Twinkling stars */}
        <circle cx="150" cy="58" r="2" className="motion-safe:animate-pulse" />
        <circle
          cx="355"
          cy="175"
          r="2"
          className="motion-safe:animate-pulse [animation-delay:-1s]"
        />
        <circle
          cx="280"
          cy="372"
          r="2"
          className="motion-safe:animate-pulse [animation-delay:-2s]"
        />
      </g>

      <circle
        cx="200"
        cy="200"
        r="150"
        className="fill-none stroke-border/25 stroke-1"
      />

      {/* Dashed outer orbit + dot rotating together */}
      <g className="origin-center transform-view motion-safe:animate-orbit-slow">
        <circle
          cx="200"
          cy="200"
          r="180"
          strokeDasharray="4 8"
          className="fill-none stroke-text-muted/60 stroke-1"
        />
        <circle cx="200" cy="20" r="5" className="fill-orange-accent" />
      </g>

      {/* Back half: full rings and moons, hidden by the planet */}
      <g transform="rotate(-20 200 200)">
        <path
          id="hero-ring"
          d="M40 200a160 50 0 1 0 320 0a160 50 0 1 0 -320 0"
          className="fill-none stroke-border stroke-1"
        />
        <path
          id="hero-ring-inner"
          d="M75 200a125 39 0 1 1 250 0a125 39 0 1 1 -250 0"
          className="fill-none stroke-border/50 stroke-1"
        />

        <g className="motion-reduce:hidden">
          {/* Outer ring moon */}
          <circle r="7" className="fill-yellow-accent">
            <animateMotion dur="10s" repeatCount="indefinite">
              <mpath href="#hero-ring" />
            </animateMotion>
          </circle>

          {/* Inner ring moon, opposite direction */}
          <circle r="4" className="fill-red-accent">
            <animateMotion dur="7s" repeatCount="indefinite">
              <mpath href="#hero-ring-inner" />
            </animateMotion>
          </circle>
        </g>
      </g>

      {/* Planet */}
      <circle cx="200" cy="200" r="70" className="fill-surface" />
      <g clipPath="url(#hero-planet)">
        <g className="fill-none stroke-border/50 stroke-1">
          {/* Bands */}
          <path d="M120 165q80-10 160 0" />
          <path d="M120 190q80-10 160 0" />
          <path d="M120 216q80-10 160 0" />
          <path d="M120 240q80-10 160 0" />

          {/* Craters */}
          <circle cx="165" cy="175" r="9" />
          <circle cx="232" cy="228" r="12" />
          <circle cx="178" cy="238" r="5" />
        </g>

        {/* Shadow on the right side */}
        <circle cx="240" cy="205" r="70" className="fill-bg/70" />
      </g>
      <circle
        cx="200"
        cy="200"
        r="70"
        className="fill-none stroke-border stroke-1"
      />

      {/* Front half: rings and moons crossing in front of the planet */}
      <g transform="rotate(-20 200 200)">
        <path
          d="M40 200a160 50 0 0 0 320 0"
          className="fill-none stroke-border stroke-1"
        />
        <path
          d="M75 200a125 39 0 0 0 250 0"
          className="fill-none stroke-border/50 stroke-1"
        />

        <g clipPath="url(#hero-front)" className="motion-reduce:hidden">
          <circle r="7" className="fill-yellow-accent">
            <animateMotion dur="10s" repeatCount="indefinite">
              <mpath href="#hero-ring" />
            </animateMotion>
          </circle>

          <circle r="4" className="fill-red-accent">
            <animateMotion dur="7s" repeatCount="indefinite">
              <mpath href="#hero-ring-inner" />
            </animateMotion>
          </circle>
        </g>

        {/* Static fallback for reduced motion */}
        <circle
          cx="360"
          cy="200"
          r="7"
          className="fill-yellow-accent motion-safe:hidden"
        />
        <circle
          cx="75"
          cy="200"
          r="4"
          className="fill-red-accent motion-safe:hidden"
        />
      </g>
    </svg>
  );
}

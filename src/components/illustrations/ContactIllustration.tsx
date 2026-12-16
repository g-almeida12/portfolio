export function ContactIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={`select-none ${className}`} aria-hidden>
      {/* Dashed connectors */}
      <g
        className="fill-none stroke-text-muted/50 stroke-1"
        strokeDasharray="4 8"
      >
        <path d="M74 198C74 240 110 260 150 260" />
        <path d="M260 120C285 120 296 108 308 100" />
      </g>

      {/* Plus marks */}
      <g className="stroke-text-muted/60 stroke-1">
        <path d="M36 40h8M40 36v8" />
        <path d="M356 368h8M360 364v8" />
      </g>

      {/* Received message */}
      <path
        d="M72 70H238A22 22 0 0 1 260 92V148A22 22 0 0 1 238 170H110L74 198L82 170H72A22 22 0 0 1 50 148V92A22 22 0 0 1 72 70Z"
        className="fill-surface stroke-border stroke-1 [stroke-linejoin:round]"
      />
      <g className="stroke-text-muted/50 stroke-5 [stroke-linecap:round]">
        <path d="M78 108H228" />
        <path d="M78 120H190" />
        <path d="M78 132H210" />
      </g>

      {/* Reply being typed */}
      <path
        d="M172 220H328A22 22 0 0 1 350 242V278A22 22 0 0 1 328 300H318L326 328L290 300H172A22 22 0 0 1 150 278V242A22 22 0 0 1 172 220Z"
        className="fill-surface stroke-border stroke-1 [stroke-linejoin:round]"
      />
      <circle
        cx="220"
        cy="260"
        r="7"
        className="fill-text-muted opacity-40 motion-safe:animate-typing"
      />
      <circle
        cx="250"
        cy="260"
        r="7"
        className="fill-text-muted opacity-40 motion-safe:animate-typing"
        style={{ animationDelay: "0.2s" }}
      />
      <circle
        cx="280"
        cy="260"
        r="7"
        className="fill-text-muted opacity-40 motion-safe:animate-typing"
        style={{ animationDelay: "0.4s" }}
      />

      {/* Accents */}
      <circle
        cx="320"
        cy="100"
        r="12"
        className="fill-none stroke-red-accent stroke-2"
      />
      <circle cx="355" cy="150" r="4" className="fill-orange-accent" />
      <circle cx="70" cy="270" r="6" className="fill-yellow-accent" />
      <circle cx="105" cy="322" r="3" className="fill-red-accent" />
    </svg>
  );
}

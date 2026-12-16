export function ErrorIllustration({ className }: { className?: string }) {
  const units = [
    {
      y: 130,
      value: "100%",
      barEnd: 224,
      box: "stroke-1 stroke-border/50",
      led: "fill-green-accent",
      bar: "stroke-green-accent",
      label: "fill-green-accent",
    },
    {
      y: 176,
      value: "100%",
      barEnd: 224,
      box: "stroke-1 stroke-border/50",
      led: "fill-green-accent",
      bar: "stroke-green-accent",
      label: "fill-green-accent",
    },
    {
      y: 222,
      value: "38%",
      barEnd: 187,
      box: "stroke-2 stroke-red-accent",
      led: "fill-red-accent",
      bar: "stroke-red-accent",
      label: "fill-red-accent",
    },
  ];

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
        <circle cx="232" cy="50" r="3" />
        <circle cx="60" cy="120" r="3" />
        <circle cx="350" cy="250" r="3" />
        <circle cx="276" cy="340" r="4" />
      </g>
      <g className="fill-yellow-accent opacity-60">
        <circle cx="48" cy="232" r="3" />
        <circle cx="332" cy="136" r="3" />
        <circle cx="190" cy="40" r="2.5" />
        <circle cx="200" cy="362" r="3" />
      </g>
      <g className="fill-red-accent opacity-60">
        <circle cx="48" cy="166" r="2.5" />
        <circle cx="156" cy="322" r="3" />
        <circle cx="352" cy="152" r="2.5" />
        <circle cx="250" cy="58" r="2.5" />
      </g>
      <g className="fill-border opacity-50">
        <circle cx="112" cy="150" r="2" />
        <circle cx="300" cy="268" r="2" />
        <circle cx="230" cy="264" r="2" />
        <circle cx="60" cy="290" r="2" />
      </g>

      {/* Server rack */}
      {units.map(({ y, value, barEnd, box, led, bar, label }) => (
        <g key={y}>
          <rect
            x="120"
            y={y}
            width="160"
            height="38"
            rx="8"
            className={`fill-surface ${box}`}
          />
          <circle cx="144" cy={y + 19} r="5" className={`${led}`} />

          {/* Bar track + value */}
          <path
            d={`M164 ${y + 19}H224`}
            strokeWidth={5}
            strokeLinecap="round"
            className="fill-none stroke-border/40"
          />
          <path
            d={`M164 ${y + 19}H${barEnd}`}
            strokeWidth={5}
            strokeLinecap="round"
            className={`fill-none ${bar}`}
          />
          <text
            x="268"
            y={y + 19}
            textAnchor="end"
            dominantBaseline="central"
            className={`${label} text-[13px] font-medium`}
          >
            {value}
          </text>
        </g>
      ))}

      {/* Alert waves */}
      <g className="motion-reduce:hidden origin-center transform-fill motion-safe:animate-alert-ring fill-none stroke-yellow-accent stroke-2">
        <path
          d="M292 92L320 140H264Z"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <path
          d="M292 92L320 140H264Z"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          style={{ animationDelay: "-1.2s" }}
        />
      </g>

      {/* Drop shadow */}
      <path
        d="M292 92L320 140H264Z"
        transform="translate(4 5)"
        strokeWidth={6}
        strokeLinejoin="round"
        className="fill-bg stroke-bg opacity-60"
      />

      {/* Triangle */}
      <path
        d="M292 92L320 140H264Z"
        strokeWidth={5}
        strokeLinejoin="round"
        className="fill-surface stroke-yellow-accent"
      />

      {/* Inner highlight */}

      {/* Exclamation mark */}
      <path
        d="M292 108V124"
        strokeWidth={4}
        strokeLinecap="round"
        className="fill-none stroke-yellow-accent"
      />
      <circle cx="292" cy="132.5" r="2.5" className="fill-yellow-accent" />
    </svg>
  );
}

export function AboutMe() {
  return (
    <div className="grid md:grid-cols-2 md:gap-8">
      <div className="md:order-2">
        <h2 className="mb-4 text-xl font-medium">Sobre mim</h2>
        <div className="space-y-4">
          <p className="leading-relaxed">
            Sou desenvolvedor full-stack e estudante de Ciência da Computação na
            UFPE, com uma base sólida em algoritmos e sistemas. Trabalho
            principalmente com TypeScript, construindo aplicações escaláveis com
            React, Next.js e Node.js. Gosto de unir boas práticas de
            arquitetura, como os princípios SOLID, a uma visão de produto e de
            design
          </p>
          <p className="leading-relaxed">
            Meus projetos mais recentes refletem isso: o Squelch, uma plataforma
            interativa para aprender SQL com desafios em forma de mistério, e o
            TypeHire, um portal de vagas que conecta profissionais de tecnologia
            a empresas.
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="hidden mx-auto mt-10 aspect-square w-full max-w-sm md:block md:order-1 md:mx-0 md:mt-0 
    mask-[radial-gradient(circle_closest-side,black_90%,transparent_100%)]
    [-webkit-mask-image:radial-gradient(circle_closest-side,black_80%,transparent_100%)]"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          {/* Grid */}
          <g className="stroke-border/40 stroke-1">
            <path d="M50 0V400M100 0V400M150 0V400M200 0V400M250 0V400M300 0V400M350 0V400" />
            <path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M0 300H400M0 350H400" />
          </g>

          {/* Static rings */}
          <g className="fill-none stroke-border stroke-1">
            <circle cx="200" cy="200" r="40" />
            <circle cx="200" cy="200" r="80" />
            <circle cx="200" cy="200" r="120" />
          </g>

          {/* Dashed ring + dot rotating together */}
          <g className="origin-center transform-view motion-safe:animate-orbit-slow">
            <circle
              cx="200"
              cy="200"
              r="160"
              strokeDasharray="4 8"
              className="fill-none stroke-text-muted/60 stroke-1"
            />
            <circle cx="200" cy="40" r="7" className="fill-[#ffa631]" />
          </g>

          {/* Dot orbiting the 80 ring */}
          <g className="origin-center transform-view motion-safe:animate-orbit">
            <circle cx="200" cy="120" r="7" className="fill-[#c01616]" />
          </g>

          {/* Dots orbiting the 120 ring, in the opposite direction */}
          <g className="origin-center transform-view motion-safe:animate-orbit-reverse">
            <circle cx="320" cy="200" r="4" className="fill-[#c04616]" />
            <circle cx="80" cy="200" r="3" className="fill-[#f37e1e]" />
          </g>

          {/* Center dot */}
          <circle cx="200" cy="200" r="15" className="fill-text" />
        </svg>
      </div>
    </div>
  );
}

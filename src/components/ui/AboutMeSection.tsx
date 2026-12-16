import { APP_SECTIONS } from "@/utils/constants";
import { AboutMeIllustration } from "../illustrations/AboutMeIllustration";

export function AboutMeSection() {
  return (
    <section
      className="grid md:grid-cols-2 md:gap-x-8 md:items-start"
      id={APP_SECTIONS.ABOUT_ME}
    >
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
        className="hidden mx-auto mt-10 aspect-square w-full max-w-sm [content-visibility:auto] md:block md:order-1 md:mx-0 md:mt-0"
      >
        <AboutMeIllustration className="h-full w-full max-w-110" />
      </div>
    </section>
  );
}

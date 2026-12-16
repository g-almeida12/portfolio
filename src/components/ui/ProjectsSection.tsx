import { ProjectCard, ProjectCardProps } from "../common/ProjectCard";
import squelchShowcase from "@/assets/images/squelch-showcase.png";
import typehireShowcase from "@/assets/images/typehire-showcase.png";
import { APP_SECTIONS } from "@/utils/constants";

const PROJECT_INFO_PROPS: ProjectCardProps[] = [
  {
    title: "TypeHire",
    description:
      "Portal de vagas que conecta profissionais de tecnologia a empresas. Tem perfis, busca com filtros e acompanhamento do status das candidaturas.",
    imgSrc: typehireShowcase,
    imgAlt: "TypeHire",
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Better Auth"],
    githubUrl: "https://github.com/g-almeida12/typehire",
    projectUrl: "https://typehire.vercel.app",
  },
  {
    title: "Squelch",
    description:
      "Plataforma para aprender SQL na prática, com um editor de consultas e feedback imediato, resolvendo desafios e mistérios narrativos que você através da análise de dados.",
    imgSrc: squelchShowcase,
    imgAlt: "Squelch",
    tools: ["TypeScript", "PostgreSQL", "SQLite", "React", "Node.js"],
    githubUrl: "https://github.com/g-almeida12/squelch",
    projectUrl: "https://squelch-sql.vercel.app",
  },
] as const;

export function ProjectsSection() {
  return (
    <section id={APP_SECTIONS.PROJECTS}>
      <h2 className="text-xl font-medium mb-4">Meus projetos</h2>

      <ul className="grid max-w-sm gap-4 sm:max-w-none sm:grid-cols-2 md:max-w-3xl lg:max-w-none lg:grid-cols-3">
        {PROJECT_INFO_PROPS.map((p) => (
          <li className="w-fit h-full" key={p.projectUrl}>
            <ProjectCard {...p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

import Image, { StaticImageData } from "next/image";
import { LinkButton } from "./Buttons";
import { ChevronRightIcon } from "@/components/icons";

export type ProjectCardProps = {
  imgSrc: StaticImageData;
  imgAlt: string;
  title: string;
  description: string;
  tools: string[];
  projectUrl: string;
  githubUrl: string;
};

export function ProjectCard({
  imgSrc,
  imgAlt,
  title,
  description,
  tools,
  projectUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border/50 bg-surface p-2">
      <div className="overflow-hidden rounded-md ring-1 ring-white/10">
        <Image
          src={imgSrc}
          alt={imgAlt}
          width={1312}
          height={668}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-video w-full object-cover object-top"
        />
      </div>

      <h3 className="mt-4 font-sans text-2xl font-semibold tracking-wide [font-variant-caps:small-caps]">
        {title}
      </h3>
      <p className="mt-1 text-text-muted">{description}</p>

      <ul className="mt-8 flex flex-wrap gap-1.5 select-none">
        {tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full border border-text-muted/20 px-2.5 py-0.5 text-xs text-text-muted"
          >
            {tool}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-5 mt-4">
        <LinkButton href={projectUrl} target="_blank" rel="noopener noreferrer">
          Ver projeto
        </LinkButton>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-row items-center justify-center gap-2 p-1 min-h-10 shrink-0 text-sm text-text-muted underline-offset-4 transition-colors hover:text-text hover:underline"
        >
          <span className="flex items-center justify-center">GitHub</span>
          <ChevronRightIcon size={24} aria-hidden />
        </a>
      </div>
    </article>
  );
}

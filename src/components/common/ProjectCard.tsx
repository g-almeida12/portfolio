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
    <article className="h-full flex flex-col rounded-lg  p-2 border border-border/20 bg-surface">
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
      <p className="mt-1 text-text-muted md:h-35">{description}</p>

      <ul className="flex flex-wrap gap-1.5 pt-8 mt-auto select-none">
        {tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full border border-text-muted/20 px-2.5 py-0.5 text-xs text-text-muted"
          >
            {tool}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-6 mt-4">
        <LinkButton href={projectUrl} target="_blank" rel="noopener noreferrer">
          Ver projeto
        </LinkButton>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-row items-center justify-center gap-1/2 p-1 min-h-10 shrink-0 text-sm text-text-muted transition-colors hover:text-text"
        >
          <span className="relative pb-0.5 after:absolute after:w-full after:h-px after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            GitHub
          </span>
          <ChevronRightIcon
            className="transition-transform translate-x-0 group-hover:translate-x-1"
            size={24}
            aria-hidden
          />
        </a>
      </div>
    </article>
  );
}

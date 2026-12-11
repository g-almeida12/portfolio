import { Button } from "../common/Buttons";
import { GitHubIcon, LinkedInIcon } from "../icons";

export function Header() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-surface)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"></div>

      <div className="relative">
        <h1 className="text-2xl font-semibold">
          <span className="block text-xl text-text-muted font-medium">
            Olá, eu sou
          </span>{" "}
          Gabriel Almeida
        </h1>
        <p className="mt-4 text-sm text-text-muted">
          Web developer. Construo sites e aplicações web simples, rápidos e bem
          feitos.
        </p>

        <div className="mt-12">
          <Button variant="border">Entre em contato</Button>
        </div>

        <div className="flex flex-row justify-center gap-8 mt-4">
          <a
            href="https://github.com/g-almeida12"
            target="_blank"
            className="flex flex-row items-center gap-2"
          >
            <GitHubIcon size={24} aria-hidden />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/gabriel-almeida17"
            target="_blank"
            className="flex flex-row items-center gap-2"
          >
            <LinkedInIcon size={24} aria-hidden />
            LinkedIn
          </a>
        </div>
      </div>{" "}
    </div>
  );
}

import { Button } from "../common/Buttons";
import { SocialMedias } from "../common/SocialMedias";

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

        <SocialMedias />
      </div>{" "}
    </div>
  );
}

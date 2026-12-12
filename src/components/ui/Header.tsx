import Image from "next/image";
import { Button } from "../common/Buttons";
import { SocialMedias } from "../common/SocialMedias";
import HeaderIllustration from "@/assets/images/header-illustration.svg";

export function Header() {
  return (
    <div className="relative grid md:grid-cols-[340px_1fr] md:gap-8 md:items-center lg:grid-cols-[400px_1fr]">
      <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-surface)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)] md:hidden" />

      <div className="relative">
        <h1 className="text-2xl font-semibold">
          <span className="block text-xl text-text-muted font-medium">
            Olá, eu sou
          </span>{" "}
          Gabriel Almeida
        </h1>
        <p className="mt-4 text-sm text-text-muted">
          Web developer que constrói sites e aplicações web simples, rápidas e
          completas.
        </p>

        <div className="mt-12">
          <Button variant="border">Entre em contato</Button>
        </div>

        <SocialMedias />
      </div>

      <div
        className="relative hidden w-full md:flex md:items-center md:justify-center"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-surface)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

        <Image
          width="886"
          height="876"
          src={HeaderIllustration}
          alt="Space"
          className="relative w-full max-w-110"
        />
      </div>
    </div>
  );
}

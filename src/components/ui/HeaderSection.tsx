import { APP_SECTIONS } from "@/utils/constants";
import { LinkButton } from "../common/Buttons";
import { SocialMedias } from "../common/SocialMedias";
import { HeaderIllustration } from "../illustrations/HeaderIllustration";

export function HeaderSection() {
  return (
    <section className="relative grid md:grid-cols-[340px_1fr] md:gap-x-8 md:items-center lg:grid-cols-[400px_1fr]" id={APP_SECTIONS.HEADER}>
      <div className="absolute inset-0 bg-[radial-gradient(circle,var(--color-surface)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_80%)] md:hidden" />

      <div className="relative max-w-sm">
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
          <LinkButton href="/#contact" variant="border">
            Entre em contato
          </LinkButton>
        </div>

        <SocialMedias />
      </div>

      <div
        className="relative hidden w-full md:flex md:items-center md:justify-end"
        aria-hidden
      >
        <HeaderIllustration className="relative w-full max-w-110" />
      </div>
    </section>
  );
}

import { LinkButton } from "@/components/common/Buttons";
import { NotFoundIllustration } from "@/components/illustrations/NotFoundIllustration";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center px-4 py-16">
      <div className="grid w-full lg:grid-cols-2 lg:items-center lg:gap-x-8">
        <div className="w-full max-w-md text-left mx-auto md:order-2 md:max-lg:text-center">
          <p className="text-xl font-semibold text-text-muted">ERRO 404</p>
          <h1 className="mt-1 text-3xl font-semibold">
            Ops, essa página se perdeu no caminho.
          </h1>
          <p className="mt-6 text-text-muted">
            Esse endereço não existe por aqui. Meu site é bem minimalista: por
            enquanto, só tem a página inicial.
          </p>

          <hr className="mt-4 mb-12" />

          <div className="flex items-center justify-center">
            <LinkButton variant="border" href="/">
              Voltar para o início
            </LinkButton>
          </div>
        </div>

        <div
          aria-hidden
          className="hidden aspect-square w-full mx-auto max-w-sm md:order-1 md:block"
        >
          <NotFoundIllustration className="h-full w-full" />
        </div>
      </div>
    </main>
  );
}

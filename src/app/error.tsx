"use client";

import { useEffect } from "react";
import { Button } from "@/components/common/Buttons";
import { ErrorIllustration } from "@/components/illustrations/ErrorIllustration";

export default function ErrorPage({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center px-6 py-16">
      <div className="grid w-full lg:grid-cols-2 lg:items-center lg:gap-x-8">
        <div className="w-full max-w-md text-left mx-auto md:order-2 md:max-lg:text-center">
          <p className="text-xl font-medium text-text-muted">Algo deu errado</p>
          <h1 className="mt-1 text-3xl font-semibold">
            Ops, esta página resolveu tirar uma folga.
          </h1>
          <p className="mt-6 text-text-muted">
            Que tal tentar novamente? Vai que ela já voltou.
          </p>

          <hr className="mt-4 mb-12" />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="border" type="button" onClick={() => reset()}>
              Tentar novamente
            </Button>
          </div>
        </div>

        <div
          aria-hidden
          className="hidden aspect-square w-full mx-auto max-w-sm md:order-1 md:block"
        >
          <ErrorIllustration className="h-full w-full" />
        </div>
      </div>
    </main>
  );
}

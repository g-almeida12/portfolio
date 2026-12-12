"use client";

import { useState } from "react";
import { SocialMedias } from "../common/SocialMedias";
import { CopyCheckIcon, CopyIcon } from "@/components/icons";

export function Contact() {
  const email = "gabrielalmeida7258@gmail.com";
  const [isCopied, setIsCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setIsCopied(true);

    window.setTimeout(() => setIsCopied(false), 2000);
  }

  return (
    <div>
      <h2 className="text-2xl font-medium">
        Aberto a novos projetos e oportunidades
      </h2>
      <p className="mt-2 text-text-muted">
        Tem uma ideia, uma vaga ou um projeto? Vamos conversar.
      </p>

      <hr className="mt-8 mb-12" />

      <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
        <a
          href={`mailto:${email}`}
          className="text-xl relative pb-0.5 after:absolute after:bottom-0 after:h-px after:w-full after:left-1/2 after:-translate-x-1/2 after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:origin-center hover:after:scale-x-100"
        >
          {email}
        </a>
        <div className="shrink">
          <button
            onClick={copyEmail}
            aria-label="Copiar e-mail"
            className="rounded-md border border-border/50y px-2 py-1 text-xs cursor-pointer text-text-muted transition-colors hover:text-text disabled:cursor-default"
            disabled={isCopied}
          >
            {isCopied ? (
              <span className="flex flex-row gap-2 items-center">
                Copiado <CopyCheckIcon size={16} aria-hidden />
              </span>
            ) : (
              <span className="flex flex-row gap-2 items-center">
                Copiar <CopyIcon size={16} aria-hidden />
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="min-w-0 w-fit mt-8">
        <SocialMedias />
      </div>
    </div>
  );
}

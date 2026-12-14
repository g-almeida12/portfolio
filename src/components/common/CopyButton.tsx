"use client";

import { useState } from "react";
import { CopyCheckIcon, CopyIcon } from "@/components/icons";

interface CopyButtonProps {
  textToCopy: string;
}

export function CopyButton({ textToCopy }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);

    window.setTimeout(() => setIsCopied(false), 2000);
  }

  return (
    <button
      onClick={copyEmail}
      aria-label="Copiar e-mail"
      className="rounded-md border border-border/50y px-2 py-1 text-xs cursor-pointer text-text-muted transition-colors hover:text-text disabled:cursor-default"
      disabled={isCopied}
    >
      {isCopied ? (
        <span className="flex flex-row gap-2 items-center">
          <CopyCheckIcon size={16} aria-hidden /> Copiado
        </span>
      ) : (
        <span className="flex flex-row gap-2 items-center">
          <CopyIcon size={16} aria-hidden /> Copiar
        </span>
      )}
    </button>
  );
}

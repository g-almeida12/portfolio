"use client";

import { useEffect, useState } from "react";
import { ChevronRightIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { APP_SECTIONS } from "@/utils/constants";

const LINKS: Record<keyof typeof APP_SECTIONS, string> = {
  HEADER: "PLACEHOLDER",
  ABOUT_ME: "Sobre mim",
  PROJECTS: "Meus projetos",
  CONTACT: "Contato",
} as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  return (
    <nav className="md:flex md:flex-row md:items-center md:justify-between">
      <div className="flex flex-row items-center justify-between py-2 md:w-fit">
        {/* Logo */}
        <span className="flex justify-center rounded-full items-center px-4 text-2xl font-semibold select-none">
          G
        </span>

        {/* Open navbar button */}
        <button
          className="px-4 cursor-pointer md:hidden"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls="navbar"
          aria-label="Abrir navegação"
        >
          <MenuIcon size={24} aria-hidden />
        </button>
      </div>

      <ul
        className={`${isOpen ? "fixed" : "hidden"} flex flex-col gap-4 top-0 bottom-0 right-0 w-full bg-bg z-100 p-4 md:static md:w-fit md:flex md:flex-row`}
        id="navbar"
      >
        {/* Close navbar button */}
        <button
          className="cursor-pointer ml-auto mb-4 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-expanded={isOpen}
          aria-controls="navbar"
          aria-label="Fechar navegação"
        >
          <CloseIcon size={24} aria-hidden />
        </button>

        {Object.entries(LINKS).map(([anchor, label]) => {
          if (anchor === "HEADER") return null;

          return (
            <li
              onClick={() => setIsOpen(false)}
              key={anchor}
              className="group block p-2 transition-colors rounded-sm text-text-muted hover:bg-border/30 hover:text-text md:p-1 md:px-2"
            >
              <a
                href={`#${APP_SECTIONS[anchor as keyof typeof APP_SECTIONS]}`}
                className="flex flex-row items-center gap-2 w-full h-full text-xl font-medium tracking-wide md:text-[16px]"
              >
                <span>{label}</span>
                <ChevronRightIcon
                  className="transition-transform translate-x-0 group-hover:translate-x-1 md:hidden"
                  size={24}
                  aria-hidden
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

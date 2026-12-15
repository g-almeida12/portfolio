"use client";

import { AnchorHTMLAttributes } from "react";
import { buttonStyles, ButtonVariant } from "./buttonStyles";
import Link from "next/link";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  href: string;
  children: React.ReactNode;
}

export function LinkButton({
  variant = "primary",
  href,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonStyles(variant)} {...props}>
      {children}
    </Link>
  );
}

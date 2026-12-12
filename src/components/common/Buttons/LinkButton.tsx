"use client";

import { AnchorHTMLAttributes } from "react";
import { buttonStyles, ButtonVariant } from "./buttonStyles";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function LinkButton({
  variant = "primary",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={buttonStyles(variant)} {...props}>
      {children}
    </a>
  );
}

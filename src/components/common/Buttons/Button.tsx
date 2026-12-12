"use client";

import { ButtonHTMLAttributes } from "react";
import { buttonStyles, ButtonVariant } from "./buttonStyles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonStyles(variant)} {...props}>
      {children}
    </button>
  );
}

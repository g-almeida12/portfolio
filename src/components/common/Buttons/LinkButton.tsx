import { AnchorHTMLAttributes } from "react";
import { buttonStyles, ButtonVariant } from "./buttonStyles";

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
    <a href={href} className={buttonStyles(variant)} {...props}>
      {children}
    </a>
  );
}

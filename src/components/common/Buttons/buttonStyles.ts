export type ButtonVariant = "primary" | "border" | "ghost";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-text border-transparent text-surface hover:bg-text/85 active:bg-text/70",
  border:
    "bg-border border-transparent text-text hover:bg-border/85 active:bg-border/70",
  ghost:
    "bg-transparent border-text text-text hover:border-text/85 hover:bg-surface/15 active:border-text/70 active:bg-surface/30",
};

export function buttonStyles(variant: ButtonVariant = "primary") {
  return `flex flex-row items-center justify-center rounded-md min-h-10 w-full max-w-md border-2 px-2 cursor-pointer font-medium transition-colors ${variantStyles[variant]}`;
}

import { GitHubIcon, LinkedInIcon } from "../icons";

export function SocialMedias() {
  const anchorStyles = "group flex flex-row items-center gap-2 text-text-muted transition-colors hover:text-text";
  const mediaStyles =
    "relative pb-0.5 after:absolute after:bottom-0 after:h-px after:w-full after:left-1/2 after:-translate-x-1/2 after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:origin-center group-hover:after:scale-x-100";

  return (
    <div className="flex flex-row justify-center gap-8 mt-4">
      <a
        href="https://github.com/g-almeida12"
        target="_blank"
        rel="noopener noreferrer"
        className={anchorStyles}
      >
        <GitHubIcon size={24} aria-hidden />
        <span className={mediaStyles}>GitHub</span>
      </a>
      <a
        href="https://linkedin.com/in/gabriel-almeida17"
        target="_blank"
        rel="noopener noreferrer"
        className={anchorStyles}
      >
        <LinkedInIcon size={24} aria-hidden />
        <span className={mediaStyles}>LinkedIn</span>
      </a>
    </div>
  );
}

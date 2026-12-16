import { SocialMedias } from "../common/SocialMedias";
import { CopyButton } from "../common/CopyButton";
import { ContactIllustration } from "../illustrations/ContactIllustration";
import { APP_SECTIONS } from "@/utils/constants";

export function ContactSection() {
  const email = "gabrielalmeida7258@gmail.com";

  return (
    <section
      className="grid overflow-x-hidden md:grid-cols-2 md:gap-x-8 md:items-center"
      id={APP_SECTIONS.CONTACT}
    >
      <div className="w-full h-fit md:order-2">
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
            className="text-base ssx:text-lg relative pb-0.5 after:absolute after:bottom-0 after:h-px after:w-full after:left-1/2 after:-translate-x-1/2 after:scale-x-0 after:bg-current max-w-5xl after:transition-transform after:duration-300 after:origin-center hover:after:scale-x-100"
          >
            {email}
          </a>

          <div className="shrink">
            <CopyButton textToCopy={email} />
          </div>
        </div>

        <div className="min-w-0 w-fit mt-6">
          <SocialMedias />
        </div>
      </div>

      <div className="relative hidden [content-visibility:auto] md:order-1 md:block">
        <ContactIllustration className="h-full max-w-90" />
      </div>
    </section>
  );
}

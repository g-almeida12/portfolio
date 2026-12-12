import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} h-full antialiased overflow-x-hidden`}>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-bg text-text" cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "Gabriel Almeida | Desenvolvedor Full-Stack",
  description:
    "Gabriel Almeida, desenvolvedor full-stack e estudante de Ciência da Computação na UFPE. Conheça meus projetos em TypeScript, React, Next.js e Node.js.",
  openGraph: {
    title: "Gabriel Almeida | Desenvolvedor Full-Stack",
    description:
      "Portfolio com projetos em TypeScript, React, Next.js e Node.js.",
    type: "website",
  },
};

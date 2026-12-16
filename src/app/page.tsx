import dynamic from "next/dynamic";
import { Navbar } from "@/components/ui/Navbar";
import { HeaderSection } from "@/components/ui/HeaderSection";
import { AboutMeSection } from "@/components/ui/AboutMeSection";
import { Footer } from "@/components/ui/Footer";

const ProjectsSection = dynamic(
  () =>
    import("@/components/ui/ProjectsSection").then(
      (mod) => mod.ProjectsSection,
    ),
  {
    loading: () => <div className="min-h-64" aria-hidden />,
  },
);

const ContactSection = dynamic(
  () =>
    import("@/components/ui/ContactSection").then((mod) => mod.ContactSection),
  {
    loading: () => <div className="min-h-64" aria-hidden />,
  },
);

export default function LandingPage() {
  return (
    <div className="min-h-dvh w-full max-w-5xl mx-auto">
      <Navbar />
      <main className="px-4 mb-20">
        <div className="mt-10">
          <HeaderSection />

          <div className="mt-50 space-y-25 md:space-y-40">
            <AboutMeSection />
            <ProjectsSection />
            <ContactSection />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

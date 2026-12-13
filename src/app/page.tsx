import { Header } from "@/components/ui/Header";
import { Navbar } from "@/components/ui/Navbar";
import { AboutMe } from "@/components/ui/AboutMe";
import { Projects } from "@/components/ui/Projects";
import { Contact } from "@/components/ui/Contact";
import { Footer } from "@/components/ui/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-dvh w-full max-w-5xl mx-auto">
      <Navbar />
      <main className="px-4 mb-20">
        <div className="mt-10">
          <Header />

          <div className="mt-50 space-y-25 md:space-y-40">
            <AboutMe />
            <Projects />
            <Contact />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

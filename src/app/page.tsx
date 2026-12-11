import { Header } from "@/components/ui/Header";
import { Navbar } from "@/components/ui/Navbar";
import { AboutMe } from "@/components/ui/AboutMe";
import { Projects } from "@/components/ui/Projects";

export default function LandingPage() {
  return (
    <div className="min-h-dvh w-full max-w-5xl mx-auto">
      <Navbar />
      <main className="px-4">
        <div className="mt-10">
          <Header />
          <div className="mt-50 space-y-10">
            <AboutMe />
            <Projects />
          </div>
        </div>
      </main>
    </div>
  );
}

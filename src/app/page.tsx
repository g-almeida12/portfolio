import { Header } from "@/components/page/Header";
import { Navbar } from "@/components/Navbar";

export default function LandingPage() {
  return (
    <div className="min-h-dvh w-full max-w-5xl mx-auto">
      <Navbar />
      <main className="px-4">
        <div className="mt-10"><Header /></div>
      </main>
    </div>
  );
}

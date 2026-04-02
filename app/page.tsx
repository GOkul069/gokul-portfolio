import HeroSection from "@/components/HeroSection";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0038FF]">
      <HeroSection />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Publications />
      <Contact />
    </main>
  );
}

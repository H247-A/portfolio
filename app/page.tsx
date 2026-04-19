import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Projects from "../components/Projects";
import Research from "../components/Research";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <Research />
      <Contact />
    </main>
  );
}

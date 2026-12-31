import Articles from "@/components/Articles";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Articles />
      <Contact />
    </main>
  );
}

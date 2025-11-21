import About from "./About/About";
import Contact from "./Contact/Contact";
import Education from "./Education/Education";
import Experience from "./Experience/Experience";
import Projects from "./Projects/Projects";
import SkillSet from "./SkillSet/SkillSet";

export default function Home() {
  return (
    // full-screen wrapper so background covers everything
    <div className="min-h-screen w-full">
      {/* glass overlay that adapts to dark/light via Tailwind's dark: utilities */}
      <div className="min-h-screen w-full">
        <section id="about" className="section py-16">
          <About />
        </section>

        <section id="skills" className="section py-16">
          <SkillSet />
        </section>

        <section id="Experience" className="section py-16">
          <Experience />
        </section>

        <section id="projects" className="section py-16">
          <Projects />
        </section>

        <section id="education" className="section py-16">
          <Education />
        </section>

        <section id="contact" className="section py-16">
          <Contact />
        </section>
      </div>
    </div>
  );
}

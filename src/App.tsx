import { useEffect } from "react";
import Frame from "./components/Frame";
import MenuBar from "./components/MenuBar";
import SkipLink from "./components/SkipLink";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import Resumes from "./components/Resumes";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import Contact from "./components/Contact";

/** One scrolling page: every section in order, with contact last before the footer. */
export default function App() {
  // Deep links like /#projects: the browser cannot jump to a section that does not exist yet.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <Frame>
      <SkipLink />
      <MenuBar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section aria-label="Quick links" className="border-t border-line">
          <QuickLinks />
        </section>
        <section id="resumes" aria-label="Resumes" className="border-t border-line">
          <Resumes />
        </section>
        <Projects />
        <Skills />
        <Experience />
        <Leadership />
        <Education />
        <Contact />
      </main>
      <Footer />
    </Frame>
  );
}

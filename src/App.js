import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Intro2026 from "./components/Intro2026";
import Hero from "./components/Hero";
import About from "./pages/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Connect from "./components/Connect";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import BackgroundLines from "./components/BackgroundLines";

function App() {
   const [showIntro, setShowIntro] = useState(
    !sessionStorage.getItem("intro2026")
  );
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
          {showIntro && <Intro2026 onFinish={() => setShowIntro(false)} />}

      {/* GLOBAL BACKGROUND */}
      <BackgroundLines />

      {/* GLOBAL UI */}
      <ScrollProgress />
      <Navbar theme={theme} setTheme={setTheme} />

      {/* FULL WIDTH HERO */}
      <Hero />

      {/* CONSTRAINED CONTENT */}
      <main className="content">
        <section id="services">
          <Services />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="connect">
          <Connect />
        </section>
      </main>

      {/* FOOTER & CURSOR */}
      <Footer />
      <CustomCursor />
    </>
  );
}

export default App;

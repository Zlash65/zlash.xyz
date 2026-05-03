import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import ProjectsSection from "./components/ProjectsSection";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import SpaceDotField from "./components/SpaceDotField";
import SplineBackground from "./components/SplineBackground";

const readInitialDarkMode = (): boolean => {
  try {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return JSON.parse(saved);
  } catch {
    // ignore
  }
  return true;
};

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(readInitialDarkMode);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => setDarkMode((mode) => !mode), []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <SpaceDotField />
      <SplineBackground />

      <div className="pointer-events-none relative z-10">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main>
          <Hero />
          <About />
          <Experience />
          <ProjectsSection />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;

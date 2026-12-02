import { useCallback, useState } from "react";
import { useMarTheme } from "./hooks/useMarTheme";
import { useGlobalEffects } from "./hooks/useGlobalEffects";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { Topbar } from "./components/layout/Topbar";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Stats } from "./components/sections/Stats";
import { TechMarquee } from "./components/sections/TechMarquee";
import { About } from "./components/sections/About";
import { Timeline } from "./components/sections/Timeline";
import { Experiences } from "./components/sections/Experiences";
import { Projects } from "./components/sections/Projects";
import { Certificates } from "./components/sections/Certificates";
import { Skills } from "./components/sections/Skills";
import { Contact } from "./components/sections/Contact";
import { WhatsAppFab } from "./components/overlays/WhatsAppFab";
import { Lightbox } from "./components/overlays/Lightbox";
import { ResumeModal } from "./components/overlays/ResumeModal";

const THEME_KEY = "portfolio-mar-theme";

const readTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) === "1";
  } catch {
    return false;
  }
};

export default function App() {
  const [marTheme, setMarTheme] = useState(readTheme);

  useMarTheme(marTheme);
  useGlobalEffects();
  useRevealOnScroll();

  const toggleTheme = useCallback(() => {
    setMarTheme((current) => {
      const next = !current;
      try {
        localStorage.setItem(THEME_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return (
    <>
      {marTheme ? (
        <div id="mar-bg" aria-hidden="true">
          <div className="mar-texture" />
          <div className="mar-details" />
          <div className="mar-scene" />
          <div className="mar-veil" />
        </div>
      ) : null}

      <ScrollProgress />
      <Topbar marTheme={marTheme} onToggleTheme={toggleTheme} />

      <Hero />
      <Stats />
      <TechMarquee />

      <main>
        <About />
        {marTheme ? <div className="mar-divider" aria-hidden="true" /> : null}
        <Timeline showKanji={marTheme} />
        <Experiences />
        {marTheme ? <div className="mar-divider is-flip" aria-hidden="true" /> : null}
        <Projects />
        {marTheme ? <div className="mar-divider" aria-hidden="true" /> : null}
        <Certificates />
        <Skills />
        <Contact />
      </main>

      {marTheme ? <div className="mar-footer-banner" aria-hidden="true" /> : null}
      <Footer />
      <WhatsAppFab />
      <Lightbox />
      <ResumeModal />
    </>
  );
}

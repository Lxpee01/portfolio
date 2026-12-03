import { LazyMotion, domAnimation } from "motion/react";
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

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <ScrollProgress />
      <Topbar />

      <Hero />
      <Stats />
      <TechMarquee />

      <main>
        <About />
        <Timeline />
        <Experiences />
        <Projects />
        <Certificates />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFab />
      <Lightbox />
      <ResumeModal />
    </LazyMotion>
  );
}


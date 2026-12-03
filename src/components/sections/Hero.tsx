import { Fragment } from "react";
import type { Variants } from "motion/react";
import {
  a as MotionA,
  button as MotionButton,
  div as MotionDiv,
  p as MotionP,
  span as MotionSpan,
} from "motion/react-m";
import { portfolio } from "../../data/portfolio";
import { useOverlays } from "../../context/OverlaysContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { DURATION, EASE, SPRING } from "../../lib/motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const itemVariants = (y: number, duration: number): Variants => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE.out },
  },
});

const nameVariants: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: DURATION.expressive, ease: EASE.out },
  },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fast, ease: EASE.out },
  },
};

export function Hero() {
  const profile = portfolio.profile;
  const { openResume } = useOverlays();
  const reduced = usePrefersReducedMotion();

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <div className="grid-lines" />
      </div>

      <MotionDiv
        className="hero__content container"
        initial={reduced ? { opacity: 0 } : "hidden"}
        animate={reduced ? { opacity: 1 } : "visible"}
        variants={reduced ? undefined : containerVariants}
        transition={reduced ? { duration: 0.12 } : undefined}
      >
        <MotionP className="eyebrow" variants={itemVariants(12, DURATION.base)}>
          <span className="eyebrow__prompt">~/portfólio</span>{" "}
          <span className="eyebrow__cursor">git status</span>
        </MotionP>

        <h1 className="hero__title">
          <MotionSpan
            className="hero__hello"
            variants={itemVariants(12, DURATION.base)}
          >
            // olá, eu sou
          </MotionSpan>
          <MotionSpan className="hero__name" variants={nameVariants}>
            {profile.name}
          </MotionSpan>
        </h1>

        {profile.role ? (
          <MotionP className="hero__role" variants={itemVariants(16, DURATION.slow)}>
            <span>{profile.role}</span>
          </MotionP>
        ) : null}

        {profile.tagline ? (
          <MotionP
            className="hero__tagline"
            variants={itemVariants(12, DURATION.base)}
          >
            {profile.tagline}
          </MotionP>
        ) : null}

        {profile.focusAreas.length > 0 ? (
          <MotionDiv className="hero__tags" variants={listVariants}>
            {profile.focusAreas.map((area) => (
              <MotionSpan className="tag" key={area} variants={listItemVariants}>
                {area}
              </MotionSpan>
            ))}
          </MotionDiv>
        ) : null}

        <MotionDiv className="hero__actions" variants={listVariants}>
          <MotionA
            href="#trajetoria"
            className="btn btn--primary"
            variants={listItemVariants}
          >
            <i className="fa-solid fa-diagram-project" /> Conheça minha trajetória
          </MotionA>
          <MotionA
            href="#contato"
            className="btn btn--ghost"
            variants={listItemVariants}
          >
            <i className="fa-regular fa-envelope" /> Entre em contato
          </MotionA>
          {portfolio.resume.file ? (
            <MotionButton
              type="button"
              className="btn btn--ghost btn--resume"
              onClick={openResume}
              variants={listItemVariants}
            >
              <i className="fa-solid fa-file-pdf" /> Ver currículo
            </MotionButton>
          ) : null}
        </MotionDiv>
      </MotionDiv>

      <MotionDiv
        className="hero__terminal"
        aria-hidden="true"
        initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24, y: 16 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={
          reduced
            ? { duration: 0.12 }
            : { ...SPRING.gentle, delay: 0.35 }
        }
      >
        <div className="terminal-window">
          <div className="terminal-window__bar">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
            <span className="terminal-window__title">felipe.json</span>
          </div>
          <pre className="terminal-window__body">
            {"{\n"}
            {"  "}
            <span className="k">"nome"</span>
            {": "}
            <span className="s">"{profile.name}"</span>
            {",\n"}
            {"  "}
            <span className="k">"cargo_objetivo"</span>
            {": "}
            <span className="s">"{profile.role}"</span>
            {",\n"}
            {"  "}
            <span className="k">"localizacao"</span>
            {": "}
            <span className="s">"{profile.location}"</span>
            {",\n"}
            {"  "}
            <span className="k">"areas_de_interesse"</span>
            {": [\n"}
            {profile.focusAreas.map((area, index) => (
              <Fragment key={area}>
                {"    "}
                <span className="s">"{area}"</span>
                {index < profile.focusAreas.length - 1 ? ",\n" : "\n"}
              </Fragment>
            ))}
            {"  ],\n"}
            {"  "}
            <span className="k">"status"</span>
            {": "}
            <span className="s">"Atuando em Tecnologia da Informação"</span>{" "}
            <span className="p" />
            {"\n"}
            {"}"}
          </pre>
        </div>
      </MotionDiv>

      <MotionA
        href="#sobre"
        className="scroll-cue"
        aria-label="Rolar para próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reduced ? 0.12 : DURATION.base,
          delay: reduced ? 0 : 0.7,
        }}
      >
        <i className="fa-solid fa-chevron-down" />
      </MotionA>
    </section>
  );
}

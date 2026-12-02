import { Fragment } from "react";
import { portfolio } from "../../data/portfolio";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useOverlays } from "../../context/OverlaysContext";
import { Particles } from "../Particles";

export function Hero() {
  const profile = portfolio.profile;
  const { openResume } = useOverlays();
  const roleText = useTypewriter([profile.role, ...profile.focusAreas]);

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <div className="grid-lines" />
        <Particles />
      </div>

      <div className="hero__content container">
        <p className="eyebrow">
          <span className="eyebrow__prompt">~/portfólio</span>{" "}
          <span className="eyebrow__cursor">git status</span>
        </p>

        <h1 className="hero__title">
          <span className="hero__hello">// olá, eu sou</span>
          <span className="hero__name">{profile.name}</span>
        </h1>

        <p className="hero__role">
          <span className="type-caret">{roleText}</span>
        </p>

        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__tags">
          {profile.focusAreas.map((area) => (
            <span className="tag" key={area}>
              {area}
            </span>
          ))}
        </div>

        <div className="hero__actions">
          <a href="#trajetoria" className="btn btn--primary">
            <i className="fa-solid fa-diagram-project" /> Conheça minha trajetória
          </a>
          <a href="#contato" className="btn btn--ghost">
            <i className="fa-regular fa-envelope" /> Entre em contato
          </a>
          {portfolio.resume.file ? (
            <button
              type="button"
              className="btn btn--ghost btn--resume"
              onClick={openResume}
            >
              <i className="fa-solid fa-file-pdf" /> Ver currículo
            </button>
          ) : null}
        </div>
      </div>

      <div className="hero__terminal" aria-hidden="true">
        <div className="terminal-window">
          <div className="terminal-window__bar">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
            <span className="terminal-window__title" />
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
      </div>

      <a href="#sobre" className="scroll-cue" aria-label="Rolar para próxima seção">
        <i className="fa-solid fa-chevron-down" />
      </a>
    </section>
  );
}

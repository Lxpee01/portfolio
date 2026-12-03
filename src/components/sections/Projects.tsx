import type { Project } from "../../data/types";
import { portfolio } from "../../data/portfolio";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { Media, SectionHeading } from "../ui/Primitives";
import { useOverlays } from "../../context/OverlaysContext";

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      {project.image ? <img src={project.image} alt={project.name} /> : null}
      <div className="lightbox__body">
        <h3>{project.name}</h3>
        <p className="meta">{project.tech.join(" · ")}</p>
        <p>{project.details || project.description}</p>
        {project.objective ? (
          <p>
            <strong>Objetivo:</strong> {project.objective}
          </p>
        ) : null}
        <div className="lightbox__links">
          {project.github ? (
            <a
              className="btn btn--ghost"
              href={project.github}
              target="_blank"
              rel="noopener"
            >
              <i className="fa-brands fa-github" /> Ver código
            </a>
          ) : null}
          {project.demo ? (
            <a
              className="btn btn--primary"
              href={project.demo}
              target="_blank"
              rel="noopener"
            >
              <i className="fa-solid fa-arrow-up-right-from-square" /> Ver demo
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}

export function Projects() {
  const { openLightbox } = useOverlays();

  return (
    <section className="section section--alt" id="projetos">
      <div className="container">
        <SectionHeading
          eyebrow="04_projetos"
          title="Projetos"
          subtitle="Clique em um card para ver os detalhes completos"
        />

        <Stagger className="project-grid" id="projects" stagger={0.08}>
          {portfolio.projects.map((project, index) => (
            <StaggerItem
              as="article"
              className="project-card"
              key={`${project.name}-${index}`}
              y={16}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`Ver detalhes de ${project.name}`}
              onClick={() => openLightbox(<ProjectDetails project={project} />)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openLightbox(<ProjectDetails project={project} />);
                }
              }}
            >
              <div className="project-card__top">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
              </div>
              <div className="project-card__media">
                <Media
                  src={project.image}
                  alt={project.name}
                  icon="fa-diagram-project"
                  label="adicione uma imagem do projeto"
                />
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="chip-row" style={{ marginBottom: 14 }}>
                  {project.tech.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-card__links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <i className="fa-brands fa-github" /> Código
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square" /> Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

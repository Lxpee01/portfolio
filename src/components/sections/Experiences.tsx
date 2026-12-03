import { portfolio } from "../../data/portfolio";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { Chip, SectionHeading } from "../ui/Primitives";

export function Experiences() {
  return (
    <section className="section" id="experiencias">
      <div className="container">
        <SectionHeading eyebrow="03_experiencias" title="Experiências profissionais" />

        <Stagger className="exp-grid" id="experiences" stagger={0.08}>
          {portfolio.experiences.map((experience, index) => (
            <StaggerItem
              as="article"
              className="exp-card"
              key={`${experience.company}-${index}`}
              y={16}
            >
              <div className="exp-card__head">
                <div>
                  <h3 className="exp-card__role">{experience.role}</h3>
                  <p className="exp-card__company">{experience.company}</p>
                </div>
                <span className="exp-card__period">{experience.period}</span>
              </div>

              <p className="exp-card__desc">{experience.description}</p>

              {experience.skillsDeveloped.length > 0 ? (
                <>
                  <p className="exp-card__label">Competências desenvolvidas</p>
                  <div className="chip-row">
                    {experience.skillsDeveloped.map((skill) => (
                      <Chip key={skill}>{skill}</Chip>
                    ))}
                  </div>
                </>
              ) : null}

              {experience.tech.length > 0 ? (
                <>
                  <p className="exp-card__label">Tecnologias</p>
                  <div className="chip-row">
                    {experience.tech.map((tech) => (
                      <Chip key={tech} accent>
                        {tech}
                      </Chip>
                    ))}
                  </div>
                </>
              ) : null}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

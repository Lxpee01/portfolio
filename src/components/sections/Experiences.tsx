import { portfolio } from "../../data/portfolio";
import { Chip, SectionHeading } from "../ui/Primitives";
import type { StyleVars } from "../../lib/style";

export function Experiences() {
  return (
    <section className="section" id="experiencias">
      <div className="container">
        <SectionHeading eyebrow="03_experiencias" title="Experiências profissionais" />

        <div className="exp-grid" id="experiences">
          {portfolio.experiences.map((experience, index) => (
            <article
              className="exp-card reveal"
              key={`${experience.company}-${index}`}
              style={{ "--d": `${(index % 4) * 90}ms` } as StyleVars}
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { portfolio } from "../../data/portfolio";
import { SectionHeading } from "../ui/Primitives";
import type { StyleVars } from "../../lib/style";

export function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <SectionHeading eyebrow="06_habilidades" title="Habilidades" />

        <div className="skills" id="skills">
          {Object.entries(portfolio.skills).map(([category, list], catIndex) => (
            <div
              className="skill-cat reveal"
              key={category}
              style={{ "--d": `${(catIndex % 4) * 90}ms` } as StyleVars}
            >
              <p className="skill-cat__title">{category}</p>
              <div className="skill-cat__list">
                {list.map((skill, index) => (
                  <span
                    className="skill-pill"
                    key={skill}
                    style={{ "--i": index } as StyleVars}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

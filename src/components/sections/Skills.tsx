import type { CSSProperties } from "react";
import { portfolio } from "../../data/portfolio";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { SectionHeading } from "../ui/Primitives";

export function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <SectionHeading eyebrow="06_habilidades" title="Habilidades" />

        <Stagger className="skills" id="skills" stagger={0.08}>
          {Object.entries(portfolio.skills).map(([category, list]) => (
            <StaggerItem className="skill-cat" key={category} y={16}>
              <p className="skill-cat__title">{category}</p>
              <div className="skill-cat__list">
                {list.map((skill, index) => (
                  <span
                    className="skill-pill"
                    key={skill}
                    style={{ "--i": index } as CSSProperties}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

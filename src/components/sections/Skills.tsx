import { portfolio } from "../../data/portfolio";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { SectionHeading } from "../ui/Primitives";

export function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="container">
        <SectionHeading eyebrow="06_habilidades" title="Habilidades" />

        <Stagger className="skills" stagger={0.06}>
          {Object.entries(portfolio.skills).map(([category, list]) => (
            <StaggerItem className="skill-cat" key={category} y={20}>
              <p className="skill-cat__title">{category}</p>
              <Stagger className="skill-cat__list" stagger={0.02}>
                {list.map((skill) => (
                  <StaggerItem as="span" className="skill-pill" key={skill} y={8}>
                    {skill}
                  </StaggerItem>
                ))}
              </Stagger>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

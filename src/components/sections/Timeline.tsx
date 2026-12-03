import { portfolio } from "../../data/portfolio";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { Media, SectionHeading } from "../ui/Primitives";

export function Timeline() {
  return (
    <section className="section section--alt" id="trajetoria">
      <div className="container">
        <SectionHeading
          eyebrow="02_trajetoria"
          title="Minha trajetória"
          subtitle="Histórico acadêmico e profissional"
        />

        <Stagger className="timeline" id="timeline" stagger={0.08}>
          <span className="timeline__line" aria-hidden="true" />
          {portfolio.timeline.map((item, index) => (
            <StaggerItem
              className="timeline__item"
              key={`${item.place}-${index}`}
              y={16}
            >
              <span className="timeline__dot" />
              <div className="timeline__card">
                <div className="timeline__thumb">
                  <Media
                    src={item.image}
                    alt={item.place}
                    icon="fa-clock-rotate-left"
                    label="sem imagem"
                  />
                </div>
                <div>
                  <p className="timeline__period">{item.period}</p>
                  <h3 className="timeline__place">{item.place}</h3>
                  <p className="timeline__role">{item.role}</p>
                  <p className="timeline__desc">{item.description}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

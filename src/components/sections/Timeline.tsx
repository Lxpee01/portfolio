import { portfolio } from "../../data/portfolio";
import { Media, SectionHeading } from "../ui/Primitives";
import type { StyleVars } from "../../lib/style";

export function Timeline({ showKanji }: { showKanji: boolean }) {
  return (
    <section
      className="section section--alt"
      id="trajetoria"
      data-kanji={showKanji ? "波" : undefined}
    >
      <div className="container">
        <SectionHeading
          eyebrow="02_trajetoria"
          title="Minha trajetória"
          subtitle={"\u00A0\u00A0Histórico acadêmico e profissional"}
        />

        <div className="timeline" id="timeline">
          {portfolio.timeline.map((item, index) => (
            <div
              className="timeline__item reveal"
              key={`${item.place}-${index}`}
              style={{ "--d": `${(index % 4) * 90}ms` } as StyleVars}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

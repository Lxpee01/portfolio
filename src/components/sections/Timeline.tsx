import { span as MotionSpan } from "motion/react-m";
import { portfolio } from "../../data/portfolio";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { EASE, SPRING } from "../../lib/motion";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { Media, SectionHeading } from "../ui/Primitives";

export function Timeline() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="section section--alt" id="trajetoria">
      <div className="container">
        <SectionHeading
          eyebrow="02_trajetoria"
          title="Minha trajetória"
          subtitle="Histórico acadêmico e profissional"
        />

        <Stagger className="timeline" id="timeline" stagger={0.08}>
          <MotionSpan
            className="timeline__line"
            aria-hidden="true"
            initial={reduced ? false : { scaleY: 0 }}
            whileInView={reduced ? undefined : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: EASE.out }}
          />
          {portfolio.timeline.map((item, index) => (
            <StaggerItem
              className="timeline__item"
              key={`${item.place}-${index}`}
              y={16}
            >
              <MotionSpan
                className="timeline__dot"
                aria-hidden="true"
                initial={reduced ? false : { scale: 0, opacity: 0 }}
                whileInView={reduced ? undefined : { scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { ...SPRING.snappy, delay: 0.12 + index * 0.07 }
                }
              />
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

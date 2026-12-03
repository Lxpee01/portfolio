import { portfolio } from "../../data/portfolio";
import { useCountUp } from "../../hooks/useCountUp";
import { Stagger, StaggerItem } from "../motion/Stagger";

interface StatItem {
  icon: string;
  count: number;
  label: string;
}

function Stat({ icon, count, label }: StatItem) {
  const { ref, value } = useCountUp(count);
  return (
    <StaggerItem as="div" className="stat">
      <i className={`fa-solid ${icon}`} />
      <span className="stat__num">
        <span ref={ref}>{value}</span>+
      </span>
      <span className="stat__label">{label}</span>
    </StaggerItem>
  );
}

export function Stats() {
  const items: StatItem[] = [
    { icon: "fa-award", count: portfolio.certificates.length, label: "Certificados" },
    { icon: "fa-diagram-project", count: portfolio.projects.length, label: "Projetos" },
    { icon: "fa-briefcase", count: portfolio.experiences.length, label: "Experiências" },
  ];

  return (
    <section className="stats" aria-label="Resumo do portfólio">
      <div className="container">
        <Stagger className="stats__grid" id="stats" amount={0.4} stagger={0.07}>
          {items.map((item) => (
            <Stat key={item.label} {...item} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

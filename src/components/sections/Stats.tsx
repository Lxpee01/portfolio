import { portfolio } from "../../data/portfolio";
import { useCountUp } from "../../hooks/useCountUp";
import type { StyleVars } from "../../lib/style";

interface StatItem {
  icon: string;
  count: number;
  label: string;
}

function Stat({ icon, count, label, index }: StatItem & { index: number }) {
  const { ref, value } = useCountUp(count);
  return (
    <div
      className="stat reveal"
      style={{ "--d": `${(index % 4) * 90}ms` } as StyleVars}
    >
      <i className={`fa-solid ${icon}`} />
      <span className="stat__num">
        <span ref={ref}>{value}</span>+
      </span>
      <span className="stat__label">{label}</span>
    </div>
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
        <div className="stats__grid" id="stats">
          {items.map((item, index) => (
            <Stat key={item.label} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

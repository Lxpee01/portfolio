import { portfolio } from "../../data/portfolio";

export function TechMarquee() {
  const skills = [
    ...new Set(Object.values(portfolio.skills).flat().map((item) => item.trim())),
  ];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__mask">
        <div className="marquee__track" id="marqueeTrack">
          <div className="marquee__group">
            {skills.map((skill) => (
              <span className="marquee__item" key={skill}>
                <i className="fa-solid fa-bolt" />
                {skill}
              </span>
            ))}
          </div>
          <div className="marquee__group" aria-hidden="true">
            {skills.map((skill) => (
              <span className="marquee__item" key={`loop-${skill}`}>
                <i className="fa-solid fa-bolt" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

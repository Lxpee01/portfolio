import { portfolio } from "../../data/portfolio";

export function TechMarquee() {
  const skills = [
    ...new Set(Object.values(portfolio.skills).flat().map((item) => item.trim())),
  ];
  const loop = [...skills, ...skills];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__mask">
        <div className="marquee__track" id="marqueeTrack">
          {loop.map((skill, index) => (
            <span className="marquee__item" key={`${skill}-${index}`}>
              <i className="fa-solid fa-bolt" />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

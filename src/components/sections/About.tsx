import { portfolio } from "../../data/portfolio";
import { Media, SectionHeading } from "../ui/Primitives";
import type { StyleVars } from "../../lib/style";

export function About() {
  const { profile, about } = portfolio;

  return (
    <section className="section" id="sobre">
      <div className="container">
        <SectionHeading eyebrow="01_sobre-mim" title="Sobre mim" />

        <div className="about">
          <div className="about__photo reveal">
            <div className="photo-frame" id="aboutPhoto">
              <Media
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                icon="fa-user"
                label="adicione sua foto em data.js → profile.photo"
              />
            </div>
          </div>
          <div className="about__text reveal" style={{ "--d": "90ms" } as StyleVars}>
            <div id="aboutParagraphs">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <h3 className="about__subheading">Objetivos</h3>
            <ul className="check-list" id="aboutGoals">
              {about.goals.map((goal) => (
                <li key={goal}>
                  <i className="fa-solid fa-circle-check" />
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

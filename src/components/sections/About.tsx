import { portfolio } from "../../data/portfolio";
import { Reveal } from "../motion/Reveal";
import { Stagger, StaggerItem } from "../motion/Stagger";
import { Media, SectionHeading } from "../ui/Primitives";

export function About() {
  const { profile, about } = portfolio;

  return (
    <section className="section" id="sobre">
      <div className="container">
        <SectionHeading eyebrow="01_sobre-mim" title="Sobre mim" />

        <div className="about">
          <Reveal className="about__photo" y={20}>
            <div className="photo-frame">
              <Media
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                icon="fa-user"
                label="adicione sua foto em data.js → profile.photo"
              />
            </div>
          </Reveal>
          <Reveal className="about__text" delay={0.08} y={20}>
            <div>
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <h3 className="about__subheading">Objetivos</h3>
            <Stagger as="ul" className="check-list" stagger={0.04}>
              {about.goals.map((goal) => (
                <StaggerItem as="li" key={goal} y={12}>
                  <i className="fa-solid fa-circle-check" />
                  {goal}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

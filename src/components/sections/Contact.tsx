import { useState, type FormEvent } from "react";
import { p as MotionP } from "motion/react-m";
import { portfolio } from "../../data/portfolio";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { DURATION, EASE } from "../../lib/motion";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../ui/Primitives";
import { useOverlays } from "../../context/OverlaysContext";

export function Contact() {
  const { openResume } = useOverlays();
  const reduced = usePrefersReducedMotion();
  const contact = portfolio.contact;
  const resume = portfolio.resume;
  const [note, setNote] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (contact.email) {
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setNote("Abrindo seu aplicativo de e-mail...");
    } else {
      setNote(
        "Configure seu e-mail em data.js → contact.email para ativar este formulário.",
      );
    }
  };

  return (
    <section className="section" id="contato">
      <div className="container">
        <SectionHeading
          eyebrow="07_contato"
          title="Vamos conversar"
          subtitle="Vamos conversar sobre projetos e oportunidades em Tecnologia da Informação"
        />

        <div className="contact">
          <Reveal className="contact__info" id="contactInfo" y={16}>
            {contact.email ? (
              <a
                className="contact__link"
                href={`mailto:${contact.email}`}
                target="_blank"
                rel="noopener"
              >
                <i className="fa-regular fa-envelope" />
                <span>
                  <strong>E-mail</strong>
                  <span>{contact.email}</span>
                </span>
              </a>
            ) : null}

            {contact.whatsappNumber ? (
              <a
                className="contact__link"
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-whatsapp" />
                <span>
                  <strong>WhatsApp</strong>
                  <span>Chamar no WhatsApp</span>
                </span>
              </a>
            ) : null}

            {contact.linkedin ? (
              <a
                className="contact__link"
                href={contact.linkedin}
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-linkedin" />
                <span>
                  <strong>LinkedIn</strong>
                  <span>{contact.linkedin.replace(/^https?:\/\//, "")}</span>
                </span>
              </a>
            ) : null}

            {contact.github ? (
              <a
                className="contact__link"
                href={contact.github}
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-github" />
                <span>
                  <strong>GitHub</strong>
                  <span>{contact.github.replace(/^https?:\/\//, "")}</span>
                </span>
              </a>
            ) : null}

            {resume.file ? (
              <a
                className="contact__link"
                href={resume.file}
                onClick={(event) => {
                  event.preventDefault();
                  openResume();
                }}
              >
                <i className="fa-solid fa-file-pdf" />
                <span>
                  <strong>Currículo</strong>
                  <span>Ver e baixar o PDF</span>
                </span>
              </a>
            ) : null}
          </Reveal>

          <Reveal className="contact__form-wrap" delay={0.08} y={16}>
            <form className="contact__form" id="contactForm" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="cName">Nome</label>
              <input type="text" id="cName" name="name" required />
            </div>
            <div className="field">
              <label htmlFor="cEmail">E-mail</label>
              <input type="email" id="cEmail" name="email" required />
            </div>
            <div className="field">
              <label htmlFor="cSubject">Assunto</label>
              <input type="text" id="cSubject" name="subject" required />
            </div>
            <div className="field">
              <label htmlFor="cMessage">Mensagem</label>
              <textarea id="cMessage" name="message" rows={5} required />
            </div>
            <button type="submit" className="btn btn--primary btn--block">
              <i className="fa-regular fa-paper-plane" /> Enviar
            </button>
            <MotionP
              className="field__note"
              id="formNote"
              aria-live="polite"
              key={note}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, ease: EASE.out }}
            >
              {note}
            </MotionP>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

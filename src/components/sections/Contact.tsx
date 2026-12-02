import { useState, type FormEvent } from "react";
import { portfolio } from "../../data/portfolio";
import { SectionHeading } from "../ui/Primitives";
import { useOverlays } from "../../context/OverlaysContext";
import type { StyleVars } from "../../lib/style";

export function Contact() {
  const { openResume } = useOverlays();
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
          <div className="contact__info reveal" id="contactInfo">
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
          </div>

          <form
            className="contact__form reveal"
            id="contactForm"
            style={{ "--d": "90ms" } as StyleVars}
            onSubmit={onSubmit}
          >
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
            <p className="field__note" id="formNote">
              {note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

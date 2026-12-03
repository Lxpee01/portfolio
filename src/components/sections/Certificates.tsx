import type { Certificate } from "../../data/types";
import { portfolio } from "../../data/portfolio";
import { Media, SectionHeading } from "../ui/Primitives";
import { useOverlays } from "../../context/OverlaysContext";
import type { StyleVars } from "../../lib/style";

function CertificateDetails({ certificate }: { certificate: Certificate }) {
  return (
    <>
      {certificate.image ? (
        <img src={certificate.image} alt={certificate.name} />
      ) : null}
      <div className="lightbox__body">
        <h3>{certificate.name}</h3>
        <p className="meta">
          {certificate.institution} · {certificate.date}
        </p>
        <p>{certificate.description}</p>
      </div>
    </>
  );
}

export function Certificates() {
  const { openLightbox } = useOverlays();

  return (
    <section className="section section--alt" id="formacoes">
      <div className="container">
        <SectionHeading
          eyebrow="05_formacoes"
          title="Formações"
          subtitle="Cursos, formações e certificações concluídas"
        />

        <div className="cert-grid" id="certificates">
          {portfolio.certificates.map((certificate, index) => (
            <button
              type="button"
              className="cert-card reveal"
              key={`${certificate.name}-${index}`}
              style={{ "--d": `${(index % 4) * 90}ms` } as StyleVars}
              aria-haspopup="dialog"
              aria-label={`Ver detalhes do certificado ${certificate.name}`}
              onClick={() =>
                openLightbox(<CertificateDetails certificate={certificate} />)
              }
            >
              <div className="cert-card__media">
                <Media
                  src={certificate.image}
                  alt={certificate.name}
                  icon="fa-award"
                  label="adicione o certificado"
                />
                <span className="cert-card__num">
                  #{String(index + 1).padStart(2, "0")}
                </span>
                <span className="cert-card__badge" aria-hidden="true">
                  <i className="fa-solid fa-award" />
                </span>
              </div>
              <div className="cert-card__body">
                <p className="cert-card__name">{certificate.name}</p>
                <p className="cert-card__inst">{certificate.institution}</p>
                <p className="cert-card__date">{certificate.date}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

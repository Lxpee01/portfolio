import { useEffect, useRef } from "react";
import { portfolio } from "../../data/portfolio";
import { useOverlays } from "../../context/OverlaysContext";

export function ResumeModal() {
  const { isResumeOpen, closeResume } = useOverlays();
  const closeRef = useRef<HTMLButtonElement>(null);
  const resume = portfolio.resume;

  useEffect(() => {
    if (!isResumeOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeResume();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isResumeOpen, closeResume]);

  if (!isResumeOpen || !resume.file) return null;

  return (
    <div
      className="resume-modal"
      id="resumeModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resumeTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeResume();
      }}
    >
      <div className="resume-modal__panel">
        <header className="resume-modal__bar">
          <h3 id="resumeTitle">
            <i className="fa-solid fa-file-pdf" /> Currículo
          </h3>
          <div className="resume-modal__actions">
            <a
              className="btn btn--primary"
              id="resumeDownload"
              href={resume.file}
              download={resume.downloadName || "curriculo.pdf"}
            >
              <i className="fa-solid fa-download" /> Baixar PDF
            </a>
            <a
              className="btn btn--ghost"
              id="resumeOpen"
              href={resume.file}
              target="_blank"
              rel="noopener"
            >
              <i className="fa-solid fa-up-right-from-square" />{" "}
              <span className="lbl-long">Abrir em nova aba</span>
              <span className="lbl-short">Nova aba</span>
            </a>
            <button
              type="button"
              className="resume-modal__close"
              id="resumeClose"
              aria-label="Fechar"
              ref={closeRef}
              onClick={closeResume}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        </header>
        <p className="resume-modal__hint">
          Se o preview não rolar no seu celular, toque em “Nova aba” ou “Baixar PDF”.
        </p>
        <div className="resume-modal__body">
          <iframe id="resumeFrame" title="Preview do currículo" src={resume.file} />
        </div>
      </div>
    </div>
  );
}

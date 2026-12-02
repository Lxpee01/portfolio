import { useEffect } from "react";
import { useOverlays } from "../../context/OverlaysContext";

export function Lightbox() {
  const { isLightboxOpen, lightboxContent, closeLightbox } = useOverlays();

  useEffect(() => {
    if (!isLightboxOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isLightboxOpen, closeLightbox]);

  if (!isLightboxOpen) return null;

  return (
    <div
      className="lightbox"
      id="lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeLightbox();
      }}
    >
      <button
        type="button"
        className="lightbox__close"
        id="lightboxClose"
        aria-label="Fechar"
        onClick={closeLightbox}
      >
        <i className="fa-solid fa-xmark" />
      </button>
      <div className="lightbox__content" id="lightboxContent">
        {lightboxContent}
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import {
  button as MotionButton,
  div as MotionDiv,
} from "motion/react-m";
import { useOverlays } from "../../context/OverlaysContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { EASE, SPRING } from "../../lib/motion";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function Lightbox() {
  const {
    isLightboxOpen,
    lightboxContent,
    lightboxOriginId,
    closeLightbox,
  } = useOverlays();
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const hasOrigin = Boolean(lightboxOriginId) && !reduced;

  useEffect(() => {
    if (!isLightboxOpen) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key !== "Tab" || !rootRef.current) return;

      const focusable = Array.from(
        rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      returnFocusRef.current?.focus();
    };
  }, [isLightboxOpen, closeLightbox]);

  useEffect(() => {
    if (!isLightboxOpen || reduced || !lightboxOriginId) return;

    const frame = requestAnimationFrame(() => {
      const source = document.getElementById(lightboxOriginId);
      const target = document.querySelector<HTMLElement>(
        "[data-lightbox-media]",
      );
      if (!source || !target) return;

      const sourceRect = source.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (!sourceRect.width || !targetRect.width) return;

      const dx = sourceRect.left - targetRect.left;
      const dy = sourceRect.top - targetRect.top;
      const sx = sourceRect.width / targetRect.width;
      const sy = sourceRect.height / targetRect.height;

      const animation = target.animate(
        [
          {
            transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
            opacity: 0.35,
          },
          { transform: "translate(0, 0) scale(1, 1)", opacity: 1 },
        ],
        { duration: 420, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
      );
      animation.addEventListener("finish", () => {
        target.style.transform = "";
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [isLightboxOpen, lightboxOriginId, reduced]);

  return (
    <AnimatePresence>
      {isLightboxOpen ? (
        <MotionDiv
          ref={rootRef}
          key="lightbox"
          className="lightbox"
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Detalhes"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.12 : 0.18, ease: EASE.out }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <MotionButton
            ref={closeRef}
            type="button"
            className="lightbox__close"
            id="lightboxClose"
            aria-label="Fechar"
            onClick={closeLightbox}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            whileHover={reduced ? undefined : { scale: 1.04 }}
            transition={{ duration: 0.14, ease: EASE.out }}
          >
            <i className="fa-solid fa-xmark" />
          </MotionButton>

          <MotionDiv
            ref={panelRef}
            className="lightbox__content"
            id="lightboxContent"
            initial={
              reduced || hasOrigin
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0.12 } }
                : {
                    opacity: 0,
                    scale: 0.98,
                    y: 6,
                    transition: { duration: 0.16, ease: EASE.in },
                  }
            }
            transition={
              reduced || hasOrigin
                ? { duration: reduced ? 0.12 : 0.18, ease: EASE.out }
                : SPRING.gentle
            }
          >
            {lightboxContent}
          </MotionDiv>
        </MotionDiv>
      ) : null}
    </AnimatePresence>
  );
}

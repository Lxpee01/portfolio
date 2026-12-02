import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion";

const GLOW_SELECTOR =
  ".exp-card, .project-card, .cert-card, .skill-cat, .gallery-item, .timeline__card, .contact__link, .contact__form";
const TILT_SELECTOR = ".cert-card, .project-card, .gallery-item";

export function useGlobalEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    if (!prefersReducedMotion() && hasFinePointer()) {
      const glow = document.createElement("div");
      glow.className = "cursor-glow";
      document.body.appendChild(glow);

      let tx = 0;
      let ty = 0;
      let x = 0;
      let y = 0;
      let running = false;
      let raf = 0;

      const loop = () => {
        x += (tx - x) * 0.14;
        y += (ty - y) * 0.14;
        glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) {
          raf = requestAnimationFrame(loop);
        } else {
          running = false;
        }
      };

      const onMove = (event: PointerEvent) => {
        tx = event.clientX;
        ty = event.clientY;
        if (!glow.classList.contains("is-on")) {
          x = tx;
          y = ty;
          glow.classList.add("is-on");
        }
        if (!running) {
          running = true;
          raf = requestAnimationFrame(loop);
        }
      };
      const onLeave = () => glow.classList.remove("is-on");

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
        cancelAnimationFrame(raf);
        glow.remove();
      });

      const onCardMove = (event: PointerEvent) => {
        const target = event.target as HTMLElement | null;
        const card = target?.closest<HTMLElement>(GLOW_SELECTOR);
        if (card) {
          const rect = card.getBoundingClientRect();
          const cx = event.clientX - rect.left;
          const cy = event.clientY - rect.top;
          card.style.setProperty("--mx", `${cx}px`);
          card.style.setProperty("--my", `${cy}px`);
          if (card.matches(TILT_SELECTOR)) {
            card.style.setProperty(
              "--ry",
              `${((cx / rect.width - 0.5) * 12).toFixed(2)}deg`,
            );
            card.style.setProperty(
              "--rx",
              `${((cy / rect.height - 0.5) * -12).toFixed(2)}deg`,
            );
          }
        }
        const btn = target?.closest<HTMLElement>(".btn");
        if (btn) {
          const rect = btn.getBoundingClientRect();
          btn.style.setProperty(
            "--bx",
            `${((event.clientX - rect.left - rect.width / 2) * 0.22).toFixed(1)}px`,
          );
          btn.style.setProperty(
            "--by",
            `${((event.clientY - rect.top - rect.height / 2) * 0.28).toFixed(1)}px`,
          );
        }
      };

      const onCardOut = (event: PointerEvent) => {
        const target = event.target as HTMLElement | null;
        const related = event.relatedTarget as Node | null;
        const card = target?.closest<HTMLElement>(GLOW_SELECTOR);
        if (card && !card.contains(related)) {
          card.style.removeProperty("--rx");
          card.style.removeProperty("--ry");
        }
        const btn = target?.closest<HTMLElement>(".btn");
        if (btn && !btn.contains(related)) {
          btn.style.removeProperty("--bx");
          btn.style.removeProperty("--by");
        }
      };

      document.addEventListener("pointermove", onCardMove, { passive: true });
      document.addEventListener("pointerout", onCardOut, { passive: true });
      cleanups.push(() => {
        document.removeEventListener("pointermove", onCardMove);
        document.removeEventListener("pointerout", onCardOut);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
}

import { a as MotionA } from "motion/react-m";
import { portfolio } from "../../data/portfolio";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { SPRING } from "../../lib/motion";

export function WhatsAppFab() {
  const number = portfolio.contact.whatsappNumber;
  const reduced = usePrefersReducedMotion();
  if (!number) return null;

  return (
    <MotionA
      href={`https://wa.me/${number}`}
      id="whatsappFab"
      className="whatsapp-fab"
      target="_blank"
      rel="noopener"
      aria-label="Conversar no WhatsApp"
      initial={reduced ? false : { opacity: 0, scale: 0.8 }}
      animate={reduced ? undefined : { opacity: 1, scale: 1 }}
      transition={reduced ? { duration: 0 } : { ...SPRING.gentle, delay: 0.6 }}
    >
      <i className="fa-brands fa-whatsapp" />
    </MotionA>
  );
}

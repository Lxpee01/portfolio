import { useScroll, useSpring } from "motion/react";
import { div as MotionDiv } from "motion/react-m";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionDiv
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  );
}

import { useMemo, type ReactNode } from "react";
import { create, div } from "motion/react-m";
import type { HTMLMotionProps } from "motion/react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { DURATION, EASE, REVEAL } from "../../lib/motion";

type Tag =
  | "div"
  | "section"
  | "article"
  | "li"
  | "span"
  | "p"
  | "footer"
  | "ul"
  | "ol"
  | "button"
  | "form"
  | "h2"
  | "h3";

interface RevealProps extends HTMLMotionProps<"div"> {
  children?: ReactNode;
  as?: Tag;
  y?: number;
  delay?: number;
  duration?: number;
  amount?: number;
}

export function Reveal({
  children,
  as = "div",
  y = REVEAL.distance,
  delay = REVEAL.delay,
  duration = DURATION.base,
  amount = 0.15,
  ...rest
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = useMemo(
    () => create(as) as typeof div,
    [as],
  );

  return (
    <MotionTag
      {...rest}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "-10% 0px" }}
      transition={{ duration, ease: EASE.out, delay }}
    >
      {children}
    </MotionTag>
  );
}

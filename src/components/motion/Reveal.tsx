import { useMemo, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE, REVEAL } from "../../lib/motion";

type Tag = "div" | "section" | "article" | "li" | "span" | "p" | "footer";

interface RevealProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  y?: number;
  delay?: number;
  duration?: number;
  amount?: number;
}

export function Reveal({
  children,
  as = "div",
  className,
  style,
  id,
  y = REVEAL.distance,
  delay = REVEAL.delay,
  duration = DURATION.base,
  amount = 0.15,
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(as), [as]);

  return (
    <MotionTag
      className={className}
      style={style}
      id={id}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "-10% 0px" }}
      transition={{ duration, ease: EASE.out, delay }}
    >
      {children}
    </MotionTag>
  );
}

import { useMemo, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { DURATION, EASE, REVEAL } from "../../lib/motion";

type Tag = "div" | "ul" | "ol" | "section" | "article";

interface StaggerProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
}

export function Stagger({
  children,
  as = "div",
  className,
  style,
  id,
  stagger = REVEAL.stagger,
  delay = 0,
  amount = 0.15,
}: StaggerProps) {
  const reduced = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(as), [as]);

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <MotionTag
      className={className}
      style={style}
      id={id}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount, margin: "-10% 0px" }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  y?: number;
  duration?: number;
}

const itemVariants = (y: number, duration: number): Variants => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE.out },
  },
});

export function StaggerItem({
  children,
  as = "div",
  className,
  style,
  id,
  y = 12,
  duration = DURATION.base,
}: StaggerItemProps) {
  const MotionTag = useMemo(() => motion.create(as), [as]);

  return (
    <MotionTag
      className={className}
      style={style}
      id={id}
      variants={itemVariants(y, duration)}
    >
      {children}
    </MotionTag>
  );
}

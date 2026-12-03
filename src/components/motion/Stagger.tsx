import { useMemo, type ReactNode } from "react";
import { create, div } from "motion/react-m";
import type { HTMLMotionProps, Variants } from "motion/react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { DURATION, EASE, REVEAL } from "../../lib/motion";

type Tag =
  | "div"
  | "ul"
  | "ol"
  | "section"
  | "article"
  | "li"
  | "span"
  | "p"
  | "button"
  | "form"
  | "h2"
  | "h3";

interface StaggerProps
  extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "variants"> {
  children?: ReactNode;
  as?: Tag;
  stagger?: number;
  delay?: number;
  amount?: number;
}

export function Stagger({
  children,
  as = "div",
  stagger = REVEAL.stagger,
  delay = 0,
  amount = 0.15,
  ...rest
}: StaggerProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = useMemo(
    () => create(as) as typeof div,
    [as],
  );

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
      {...rest}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount, margin: "-10% 0px" }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children?: ReactNode;
  as?: Tag;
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
  y = 12,
  duration = DURATION.base,
  ...rest
}: StaggerItemProps) {
  const MotionTag = useMemo(
    () => create(as) as typeof div,
    [as],
  );

  return (
    <MotionTag {...rest} variants={itemVariants(y, duration)}>
      {children}
    </MotionTag>
  );
}

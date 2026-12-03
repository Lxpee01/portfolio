import type { Transition } from "motion/react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const DURATION = {
  fast: 0.14,
  base: 0.22,
  slow: 0.32,
  expressive: 0.42,
} as const;

export const EASE = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  in: [0.4, 0, 1, 1],
} as const;

export const SPRING = {
  gentle: { type: "spring", stiffness: 260, damping: 30, mass: 0.9 },
  snappy: { type: "spring", stiffness: 420, damping: 34, mass: 0.8 },
  soft: { type: "spring", stiffness: 170, damping: 26, mass: 1 },
} as const satisfies Record<string, Transition>;

export const REVEAL = {
  distance: 20,
  stagger: 0.05,
  delay: 0.05,
} as const;

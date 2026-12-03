import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";

interface MediaProps {
  src: string | null;
  alt: string;
  icon?: string;
  label?: string;
}

export function Media({
  src,
  alt,
  icon = "fa-image",
  label = "adicione uma imagem",
}: MediaProps) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" />;
  }
  return (
    <div className="placeholder-box">
      <i className={`fa-solid ${icon}`} />
      <span>{label}</span>
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <>
      <Reveal as="p" className="section__eyebrow" y={12}>
        // {eyebrow}
      </Reveal>
      <Reveal as="h2" className="section__title" delay={0.06} y={16}>
        {title}
      </Reveal>
      {subtitle ? (
        <Reveal as="p" className="section__subtitle" delay={0.12} y={12}>
          {subtitle}
        </Reveal>
      ) : null}
    </>
  );
}

export function Chip({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={accent ? "chip chip--accent" : "chip"}>{children}</span>;
}

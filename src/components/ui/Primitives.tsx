import type { ReactNode } from "react";
import type { StyleVars } from "../../lib/style";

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
      <p className="section__eyebrow reveal">// {eyebrow}</p>
      <h2 className="section__title reveal" style={{ "--d": "90ms" } as StyleVars}>
        {title}
      </h2>
      {subtitle ? (
        <p className="section__subtitle reveal" style={{ "--d": "180ms" } as StyleVars}>
          {subtitle}
        </p>
      ) : null}
    </>
  );
}

export function Chip({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={accent ? "chip chip--accent" : "chip"}>{children}</span>;
}

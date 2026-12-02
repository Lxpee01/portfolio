import { useEffect } from "react";
import { CSS, SVG } from "../theme/mar-theme.js";

const MAR_VARS = [
  "--mar-torii",
  "--mar-banner",
  "--mar-divisor",
  "--mar-seigaiha",
  "--mar-detalhes",
] as const;

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@600&text=%E6%B5%B7%E6%B3%A2%E6%BD%AE&display=swap";

const strip = (svg: string) =>
  svg
    .replace(/<(animate|animateTransform|animateMotion|set)\b[^>]*\/>/g, "")
    .replace(
      /<(animate|animateTransform|animateMotion|set)\b[^>]*>[\s\S]*?<\/\1>/g,
      "",
    );

const toUri = (svg: string, reduce: boolean) =>
  `url("data:image/svg+xml,${encodeURIComponent(reduce ? strip(svg) : svg)}")`;

export function useMarTheme(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const setVars = () => {
      const reduce = media.matches;
      const svg = SVG as Record<string, string>;
      root.style.setProperty("--mar-torii", toUri(svg.torii, reduce));
      root.style.setProperty("--mar-banner", toUri(svg.banner, reduce));
      root.style.setProperty("--mar-divisor", toUri(svg.divisor, reduce));
      root.style.setProperty("--mar-seigaiha", toUri(svg.seigaiha, reduce));
      root.style.setProperty("--mar-detalhes", toUri(svg.detalhes, reduce));
    };

    setVars();

    let style = document.getElementById("mar-style");
    if (!style) {
      style = document.createElement("style");
      style.id = "mar-style";
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    let font = document.getElementById("mar-font") as HTMLLinkElement | null;
    if (!font) {
      font = document.createElement("link");
      font.id = "mar-font";
      font.rel = "stylesheet";
      font.href = FONT_URL;
      document.head.appendChild(font);
    }

    root.classList.add("mar-theme");
    media.addEventListener?.("change", setVars);

    return () => {
      media.removeEventListener?.("change", setVars);
      root.classList.remove("mar-theme");
      MAR_VARS.forEach((name) => root.style.removeProperty(name));
      document.getElementById("mar-style")?.remove();
      document.getElementById("mar-font")?.remove();
    };
  }, [enabled]);
}

import { useEffect, useState } from "react";
import { portfolio } from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";

interface NavItem {
  id: string;
  label: string;
  cta?: boolean;
}

const NAV: NavItem[] = [
  { id: "home", label: "início" },
  { id: "sobre", label: "sobre" },
  { id: "trajetoria", label: "trajetória" },
  { id: "experiencias", label: "experiências" },
  { id: "projetos", label: "projetos" },
  { id: "formacoes", label: "formações" },
  { id: "habilidades", label: "habilidades" },
  { id: "contato", label: "contato", cta: true },
];

const NAV_IDS = NAV.map((item) => item.id);

interface TopbarProps {
  marTheme: boolean;
  onToggleTheme: () => void;
}

export function Topbar({ marTheme, onToggleTheme }: TopbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const brand =
    (portfolio.profile.name || "seu-nome").split(" ")[0].toLowerCase() + ".dev";

  return (
    <header
      className={`topbar${scrolled ? " is-scrolled" : ""}`}
      id="topbar"
    >
      <div className="topbar__inner">
        <a href="#home" className="brand">
          <span className="brand__dot" aria-hidden="true" />
          <span className="brand__name">{brand}</span>
        </a>

        <nav className={`nav${open ? " is-open" : ""}`} id="nav">
          {NAV.map((item) => {
            const classes = [
              "nav__link",
              item.cta ? "nav__link--cta" : "",
              active === item.id ? "is-active" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={classes}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="theme-toggle"
          aria-pressed={marTheme}
          aria-label="Alternar tema Mar Japonês"
          title="Alternar tema Mar Japonês"
          onClick={onToggleTheme}
        >
          <i className="fa-solid fa-water" />
        </button>

        <button
          type="button"
          className={`menu-toggle${open ? " is-open" : ""}`}
          id="menuToggle"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

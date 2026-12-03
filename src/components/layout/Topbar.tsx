import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import {
  nav as MotionNav,
  span as MotionSpan,
} from "motion/react-m";
import { portfolio } from "../../data/portfolio";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { EASE, SPRING } from "../../lib/motion";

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

interface Indicator {
  x: number;
  width: number;
  visible: boolean;
}

function navLinkClass(item: NavItem, active: string) {
  return [
    "nav__link",
    item.cta ? "nav__link--cta" : "",
    active === item.id ? "is-active" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function Topbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState<Indicator>({
    x: 0,
    width: 0,
    visible: false,
  });
  const active = useScrollSpy(NAV_IDS);
  const reduced = usePrefersReducedMotion();

  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;

    const update = () => {
      const link = nav.querySelector<HTMLElement>(
        `[data-nav-id="${active}"]`,
      );
      const navRect = nav.getBoundingClientRect();
      if (!link || active === "contato" || navRect.width === 0) {
        setIndicator((current) => ({ ...current, visible: false }));
        return;
      }
      const linkRect = link.getBoundingClientRect();
      setIndicator({
        x: linkRect.left - navRect.left,
        width: linkRect.width,
        visible: true,
      });
    };

    update();
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => {});
    return () => window.removeEventListener("resize", update);
  }, [active]);

  useEffect(() => {
    if (!open) return;

    const nav = mobileNavRef.current;
    nav?.querySelector<HTMLAnchorElement>(".nav__link")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !nav) return;

      const focusable = Array.from(
        nav.querySelectorAll<HTMLElement>(".nav__link"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const brand =
    (portfolio.profile.name || "seu-nome").split(" ")[0].toLowerCase() + ".dev";

  const motionTransition = reduced ? { duration: 0 } : SPRING.snappy;

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}`} id="topbar">
      <div className="topbar__inner">
        <a href="#home" className="brand" aria-label="Ir para o início">
          <span className="brand__dot" aria-hidden="true" />
          <span className="brand__name">{brand}</span>
        </a>

        <nav
          ref={desktopNavRef}
          className="nav nav--desktop"
          aria-label="Navegação principal"
        >
          <span
            className="nav__indicator"
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicator.x}px, 0, 0)`,
              width: indicator.width,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-nav-id={item.id}
              className={navLinkClass(item, active)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <AnimatePresence>
          {open ? (
            <MotionNav
              key="mobile-nav"
              ref={mobileNavRef}
              id="mobileNav"
              className="nav nav--mobile"
              aria-label="Navegação mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: EASE.out }}
            >
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={navLinkClass(item, active)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </MotionNav>
          ) : null}
        </AnimatePresence>

        <button
          ref={toggleRef}
          type="button"
          className={`menu-toggle${open ? " is-open" : ""}`}
          id="menuToggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobileNav"
          onClick={() => setOpen((value) => !value)}
        >
          <MotionSpan
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={motionTransition}
          />
          <MotionSpan
            animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={motionTransition}
          />
          <MotionSpan
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={motionTransition}
          />
        </button>
      </div>
    </header>
  );
}

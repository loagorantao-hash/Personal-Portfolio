import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/autobots", label: "AutoBots" },
  { to: "/contact", label: "Contact" },
];

type NavigationPhase = "top" | "hero" | "after";

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<NavigationPhase>("top");

  useEffect(() => {
    setPhase("top");
    let raf = 0;

    const check = () => {
      raf = 0;
      const hero = document.querySelector<HTMLElement>("[data-nav-hero]");
      if (window.scrollY <= 10) {
        setPhase("top");
      } else if (!hero) {
        setPhase("after");
      } else {
        setPhase(hero.getBoundingClientRect().bottom <= 0 ? "after" : "hero");
      }
    };

    const scheduleCheck = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };

    scheduleCheck();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    const observer = new ResizeObserver(scheduleCheck);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const hidden = phase === "hero" && !open;
  const pill = phase === "after" || open;

  return (
    <header className={`site-header ${hidden ? "site-header--hidden" : ""} ${pill ? "site-header--pill" : "site-header--top"}`}>
      <div className="site-header__surface">
        <nav aria-label="Main navigation" className="site-header__nav">
          <Link to="/" className="site-logo" aria-label="Loago Rantao home">Loago<span>.</span></Link>

          <ul className="desktop-nav">
            {links.map(({ to, label }) => (
              <li key={to}><NavLink to={to} end={to === "/"}>{label}</NavLink></li>
            ))}
          </ul>

          <div className="site-header__actions">
            <Link className="header-cta" to="/contact">Let’s connect</Link>
            <button
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} tabIndex={open ? 0 : -1}>
              {label}
            </NavLink>
          ))}
          <Link className="mobile-menu__cta" to="/contact" tabIndex={open ? 0 : -1}>Let’s connect</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/autobots", label: "AutoBots" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 24);
  const { pathname } = useLocation();

  useEffect(() => {
    let rafId = 0;
    let floating = window.scrollY > 24;
    const checkScroll = () => {
      const y = window.scrollY;
      if (!floating && y > 24) { floating = true; setScrolled(true); }
      else if (floating && y < 8) { floating = false; setScrolled(false); }
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(rafId); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const active = (to: string) => to === "/autobots"
    ? pathname === "/autobots" || pathname === "/rantaox"
    : to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className={`site-header ${scrolled ? "site-header--floating" : ""}`}>
      <nav aria-label="Main navigation" className="site-header__nav section-container">
        <Link to="/" className="site-logo" aria-label="Loago Rantao home">
          Loago<span>.</span>
        </Link>

        <ul className="desktop-nav">
          {links.map(({ to, label }) => (
            <li key={to}><Link to={to} aria-current={active(to) ? "page" : undefined}>{label}</Link></li>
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
          <Link key={to} to={to} aria-current={active(to) ? "page" : undefined} tabIndex={open ? 0 : -1}>
            {label}
          </Link>
        ))}
        <Link className="mobile-menu__cta" to="/contact" tabIndex={open ? 0 : -1}>Start a conversation</Link>
      </div>
    </header>
  );
};

export default Navbar;

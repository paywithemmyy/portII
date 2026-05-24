import { useState, useEffect } from "react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import "./Navbar.css";

const LINKS = ["about", "projects", "skills", "experience", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(LINKS);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <button className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <span className="nav__logo-bracket">&lt;</span>
        Emmy
        <span className="nav__logo-bracket">/&gt;</span>
      </button>

      <ul className={`nav__links ${menuOpen ? "nav__links--open" : ""}`}>
        {LINKS.map(link => (
          <li key={link}>
            <button
              className={`nav__link ${active === link ? "nav__link--active" : ""}`}
              onClick={() => scrollTo(link)}
            >
              {link}
            </button>
          </li>
        ))}
        <li>
          <a className="nav__cta" href="mailto:olaideolamide001@gmail.com">Hire Me</a>
        </li>
      </ul>

      <button
        className={`nav__burger ${menuOpen ? "nav__burger--open" : ""}`}
        onClick={() => setMenuOpen(m => !m)}
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}

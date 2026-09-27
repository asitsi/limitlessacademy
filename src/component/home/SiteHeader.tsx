"use client";

import { useEffect, useState } from "react";
import { BallLogo } from "./ui";

export default function SiteHeader() {
  const [stuck, setStuck] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={stuck ? "la-header la-stuck" : "la-header"}>
      <nav className="la-nav">
        <a href="#top" aria-label="Limitless home"><BallLogo /></a>
        <div className="la-nav-links">
          <a href="#coaches">Coaches</a>
          <a href="#programs">Programs</a>
          <a href="#branches">Branches</a>
          <a href="#voices">Results</a>
        </div>
        <a href="#book" className="la-btn">Book a free trial</a>
        <button
          className="la-menu-btn"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </nav>
      <div className={isMenuOpen ? "la-mobile-menu la-open" : "la-mobile-menu"}>
        <a href="#coaches" onClick={closeMenu}>Coaches</a>
        <a href="#programs" onClick={closeMenu}>Programs</a>
        <a href="#branches" onClick={closeMenu}>Branches</a>
        <a href="#voices" onClick={closeMenu}>Results</a>
        <a href="#book" className="la-btn" onClick={closeMenu}>Book a free trial</a>
      </div>
    </header>
  );
}

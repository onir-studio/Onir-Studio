import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
const logoPath = `${import.meta.env.BASE_URL}images/onir-logo.png`;
export function OnirLogo({ footer = false }) {
  return (
    <img
      src={logoPath}
      alt="Onir for Media Production"
      className={`brand-logo-img ${footer ? 'footer-size' : ''}`}
    />
  );
}

export default function Navbar() {
  const { t, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#services', label: t.nav.services },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#testimonials', label: t.nav.testimonials },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#" className="brand-logo" aria-label="Onir for Media Production">
            <OnirLogo />
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-btn"
              onClick={toggleLang}
              aria-label="Switch language"
            >
              <Globe size={15} />
              <span>{t.nav.langSwitch}</span>
            </button>
            <a href="#contact" className="btn btn-primary" style={{ padding: '10px 20px' }}>
              {t.nav.bookNow}
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.bookNow}
          </a>
        </div>
      )}
    </>
  );
}

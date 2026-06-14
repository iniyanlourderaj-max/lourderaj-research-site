import { useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#research', label: 'Research' },
  { href: '#people', label: 'People' },
  { href: '#publications', label: 'Publications' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);

    const section = document.querySelector(href);
    if (!section) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', href);
  };

  return (
    <header className="nav">
      <a href="#home" className="brand" onClick={(event) => scrollToSection(event, '#home')}>
        Lourderaj Research Group
      </a>
      <button
        className={`menuToggle${menuOpen ? ' active' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="primary-navigation" className={menuOpen ? 'open' : ''}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(event) => scrollToSection(event, link.href)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

import { useState } from 'react';

const SECTIONS = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#testimonials', label: 'Testimonials' },
];

/** Navigation bar with section links, smooth scroll, and mobile menu toggle */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav>
      <div>
        {SECTIONS.map((s) => (
          <a key={s.href} href={s.href} onClick={(e) => handleNavClick(e, s.href)}>
            {s.label}
          </a>
        ))}
      </div>
      <button
        type="button"
        aria-label="Menu"
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        &#9776;
      </button>
      {mobileOpen && (
        <div data-testid="mobile-nav">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href} onClick={(e) => handleNavClick(e, s.href)}>
              {s.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

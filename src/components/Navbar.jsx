import React, { useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, hidden, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`navbar-wrap ${hidden ? 'nav-hidden' : ''}`}>
      <nav className="navbar">
        <a className="logo" href="#home">
          NITESH<span className="dot">.</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button className="resume-btn" type="button" onClick={onOpenResume}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
            </svg>
            Resume
          </button>
          <button
            className="mobile-menu-btn"
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </nav>
    </div>
  );
}

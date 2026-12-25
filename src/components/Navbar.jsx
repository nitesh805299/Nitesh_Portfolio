import React, { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, hidden, onOpenResume, theme, onToggleTheme }) {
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
          <button
            className="nav-theme-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light (Warm Sand) theme' : 'Switch to Dark (Midnight Navy) theme'}
            title={theme === 'dark' ? 'Light mode (Warm Sand)' : 'Dark mode (Midnight Navy)'}
          >
            {theme === 'dark' ? <Sun size={17} strokeWidth={2.1} /> : <Moon size={17} strokeWidth={2.1} />}
          </button>

          <button className="resume-btn" type="button" onClick={onOpenResume}>
            <FileText size={14} strokeWidth={2.2} />
            <span>Resume</span>
          </button>

          <button
            className="mobile-menu-btn"
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
    </div>
  );
}

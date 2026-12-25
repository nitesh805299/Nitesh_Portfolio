import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <strong>
              {PROFILE.fullName.toUpperCase()}
              <span style={{ color: 'var(--accent-bright)' }}>.</span>
            </strong>
            <p>© 2026 • Full-Stack Developer • Backend Developer • UI/UX Design Developer</p>
          </div>

          <div className="footer-right-controls">
            <SocialIcons variant="icons" />
            <button
              type="button"
              className="icon-circle-btn back-top-btn"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp size={18} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

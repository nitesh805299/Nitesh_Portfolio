import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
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

          <div className="footer-socials">
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

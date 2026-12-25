import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { PROFILE } from '../data/portfolioData';

export default function InterludeBanner({ onOpenResume }) {
  return (
    <section className="interlude">
      <div className="container">
        <div className="liquid-glass corner-brackets interlude-card reveal">
          <span className="cb cb-tl" />
          <span className="cb cb-br" />
          <div className="interlude-copy">
            <span className="eyebrow">// Engineering Philosophy</span>
            <h3>
              Code with <span className="serif-it">discipline.</span> Design with clarity. Ship with purpose.
            </h3>
            <p>
              From transaction-safe PostgreSQL backends to isolated Playwright browser workers and clean interfaces — every project below solves a real problem end-to-end.
            </p>
            <div className="hero-btns">
              <a href="#projects" className="pill-btn solid">
                <span>Explore Projects</span>
                <ArrowRight size={15} />
              </a>
              <button type="button" className="pill-btn" onClick={onOpenResume}>
                <FileText size={15} />
                <span>Open Resume</span>
              </button>
            </div>
          </div>

          {/* Pure crisp portrait — zero glow, zero shadow, zero circle */}
          <div className="interlude-photo-slot">
            <img className="interlude-photo" src={portrait} alt={PROFILE.fullName} />
          </div>
        </div>
      </div>
    </section>
  );
}

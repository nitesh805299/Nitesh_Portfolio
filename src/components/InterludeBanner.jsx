import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';

export default function InterludeBanner({ onOpenResume }) {
  return (
    <section className="interlude section-bg-wrap">
      <img className="section-bg-img" src={BG_IMAGES.interlude} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />

      <div className="container">
        <div className="liquid-glass corner-brackets interlude-card reveal">
          <span className="cb cb-tl" />
          <span className="cb cb-br" />
          <div className="interlude-copy">
            <span className="eyebrow">// Engineering Philosophy</span>
            <h3>
              Code with <span>discipline</span>. Design with clarity. Ship with purpose.
            </h3>
            <p>
              From transaction-safe PostgreSQL backends to isolated Playwright browser workers and polished interfaces — every project below solves a real problem end-to-end.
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

          <div className="interlude-photo-slot">
            {/* Soft borderless ambient glow only — NO circle cutting across photo */}
            <div className="interlude-soft-glow" />
            <img className="interlude-photo" src={portrait} alt={PROFILE.fullName} />
          </div>
        </div>
      </div>
    </section>
  );
}

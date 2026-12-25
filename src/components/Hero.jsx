import React from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';

export default function Hero({ scrollY, onOpenResume }) {
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const progress = Math.min(1, Math.max(0, scrollY / (vh * 0.6)));
  const watermarkOpacity = Math.max(0, 1 - progress * 1.45);
  const watermarkShift = scrollY * 0.4;
  const portraitShift = scrollY * 0.1;

  return (
    <header className="hero section-bg-wrap" id="home">
      <img
        className="section-bg-img"
        src={BG_IMAGES.hero}
        alt=""
        aria-hidden="true"
        style={{ transform: `translateY(${scrollY * 0.1}px) scale(1.04)` }}
      />
      <div className="section-bg-veil hero-veil" />

      {/* Huge PORTFOLIO watermark smoothly rises and hides on scroll */}
      <div
        className="hero-watermark"
        style={{
          transform: `translate(-50%, calc(-50% - ${watermarkShift}px)) scale(${1 + progress * 0.06})`,
          opacity: watermarkOpacity,
        }}
      >
        PORTFOLIO
      </div>

      {/* Clean borderless ambient glow behind portrait (NO overlapping circles!) */}
      <div className="hero-portrait-glow" />

      <div
        className="hero-portrait-wrap"
        style={{ transform: `translate(-50%, ${portraitShift}px)` }}
      >
        <img className="hero-portrait" src={portrait} alt={PROFILE.fullName} />
      </div>

      {/* Tight bottom-edge seam blend only (never climbs over chest!) */}
      <div className="hero-bottom-fade" />

      <div className="container">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="status-line">
              <span className="pulse-dot" />
              <span>B.Tech CSE • AKGEC ({PROFILE.graduation})</span>
            </div>
            <p className="hero-hi">
              Hi <span className="light">I’m</span>
            </p>
            <h1 className="hero-name-accent">{PROFILE.firstName}</h1>
            <h2 className="hero-name-last">{PROFILE.lastName}</h2>
            <p className="hero-desc">
              I engineer scalable end-to-end web systems and reliable backend APIs — pairing structured architecture with clean, modern digital experiences.
            </p>
            <div className="hero-btns">
              <button type="button" className="pill-btn solid" onClick={onOpenResume}>
                <ExternalLink size={15} strokeWidth={2.2} />
                <span>View Resume</span>
              </button>
              <a href="#projects" className="pill-btn">
                <Briefcase size={15} strokeWidth={2.2} />
                <span>View Projects</span>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="role-kicker">Full-Stack &amp; Backend</div>
            <h2 className="role-big">Developer</h2>
            <div className="role-sublist">
              <span className="role-tag-line">
                <span className="tag-dot" /> Backend Developer &amp; APIs
              </span>
              <span className="role-tag-line">
                <span className="tag-dot" /> UI/UX Design Developer
              </span>
              <span className="role-tag-line">
                <span className="tag-dot" /> System Design &amp; Cloud
              </span>
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        <span className="mouse-icon">
          <span />
        </span>
        <span>Scroll Down</span>
      </a>
    </header>
  );
}

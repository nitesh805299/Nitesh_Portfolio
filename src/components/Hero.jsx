import React from 'react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';

export default function Hero({ scrollY, onOpenResume }) {
  // Smooth scroll-linked hide effect on the huge "PORTFOLIO" watermark & gentle portrait parallax
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const progress = Math.min(1, Math.max(0, scrollY / (vh * 0.62)));
  const watermarkOpacity = Math.max(0, 1 - progress * 1.45);
  const watermarkShift = scrollY * 0.42;
  const portraitShift = scrollY * 0.14;
  const portraitOpacity = Math.max(0, 1 - progress * 0.85);

  return (
    <header className="hero section-bg-wrap" id="home">
      <img
        className="section-bg-img"
        src={BG_IMAGES.hero}
        alt=""
        aria-hidden="true"
        style={{ transform: `translateY(${scrollY * 0.12}px) scale(1.04)` }}
      />
      <div className="section-bg-veil" />

      {/* PORTFOLIO watermark smoothly rises & hides as user scrolls */}
      <div
        className="hero-watermark"
        style={{
          transform: `translate(-50%, calc(-50% - ${watermarkShift}px)) scale(${1 + progress * 0.08})`,
          opacity: watermarkOpacity,
        }}
      >
        PORTFOLIO
      </div>

      <div className="hero-ring" />
      <div className="hero-ring hero-ring-2" />

      <div
        className="hero-portrait-wrap"
        style={{
          transform: `translate(-50%, ${portraitShift}px)`,
          opacity: portraitOpacity,
        }}
      >
        <img className="hero-portrait" src={portrait} alt={PROFILE.fullName} />
      </div>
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
              I engineer scalable end-to-end web systems and reliable backend APIs — pairing structured architecture with clean, liquid-glass digital experiences.
            </p>
            <div className="hero-btns">
              <button type="button" className="pill-btn solid" onClick={onOpenResume}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                </svg>
                View Resume
              </button>
              <a href="#projects" className="pill-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                View Projects
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="role-kicker">Full-Stack &amp; Backend</div>
            <h2 className="role-big">Developer</h2>
            <div className="role-sublist">
              <span className="role-tag-line">
                <strong>•</strong> Backend Developer &amp; APIs
              </span>
              <span className="role-tag-line">
                <strong>•</strong> UI/UX Design Developer
              </span>
              <span className="role-tag-line">
                <strong>•</strong> System Design &amp; Cloud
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

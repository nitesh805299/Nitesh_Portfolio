import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react';
import { BG_IMAGES, MORE_REPOS, PROJECTS } from '../data/portfolioData';

export default function Projects({ onOpenCase }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PROJECTS.length;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // Rotate deck infinitely so after #6 Green Vatika, #1 BooksBin immediately loops back!
  const orderedProjects = useMemo(() => {
    const out = [];
    for (let offset = 0; offset < total; offset++) {
      const idx = (activeIndex + offset) % total;
      out.push({ proj: PROJECTS[idx], originalIdx: idx, isActive: offset === 0 });
    }
    return out;
  }, [activeIndex, total]);

  return (
    <section className="block section-bg-wrap" id="projects">
      <img className="section-bg-img" src={BG_IMAGES.projects} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />

      <div className="container">
        <div className="projects-top-bar reveal">
          <div>
            <span className="eyebrow">// 04 • Creative Works</span>
            <h2 className="sec-heading">
              Featured <span className="serif-it">Projects.</span>
            </h2>
            <p className="sec-sub">
              Seamless looping showcase — click any strip or use arrows to keep cycling infinitely through my work.
            </p>
          </div>

          <div className="loop-controls" aria-label="Project carousel controls">
            <span className="loop-counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={goPrev}
              aria-label="Previous project"
              title="Previous project"
            >
              <ChevronLeft size={18} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={goNext}
              aria-label="Next project"
              title="Next project"
            >
              <ChevronRight size={18} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="accordion-deck reveal">
          {orderedProjects.map(({ proj, originalIdx, isActive }) => (
            <article
              key={proj.id}
              className={`acc-card ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                if (e.target.closest('a') || e.target.closest('button')) return;
                setActiveIndex(originalIdx);
              }}
            >
              <img className="acc-bg right-focus" src={proj.image} alt={proj.title} />
              <div className="acc-overlay" />

              <div className="acc-vertical-label">
                <span className="v-num">{proj.num}</span>
                <span className="v-title">{proj.shortTitle}</span>
              </div>

              <div className="acc-content">
                <span className="acc-tag-top">{proj.eyebrow}</span>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="acc-tags">
                  {proj.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="acc-actions">
                  {proj.live && (
                    <a className="acc-btn primary" href={proj.live} target="_blank" rel="noopener noreferrer">
                      <span>Live Demo</span>
                      <ExternalLink size={13} strokeWidth={2.2} />
                    </a>
                  )}
                  {proj.repo && (
                    <a className="acc-btn" href={proj.repo} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    className={`acc-btn ${proj.noExternalLinks ? 'primary' : ''}`}
                    type="button"
                    onClick={() => onOpenCase(proj)}
                  >
                    <Info size={14} strokeWidth={2.1} />
                    <span>{proj.noExternalLinks ? 'Project Details' : 'Details'}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Loop dots */}
        <div className="loop-dots reveal" role="tablist" aria-label="Select project">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`loop-dot ${idx === activeIndex ? 'active' : ''}`}
              aria-label={`Show ${p.title}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <div className="more-repos reveal">
          <span className="eyebrow" style={{ margin: '0 6px 0 0', fontSize: '0.7rem' }}>
            More on GitHub:
          </span>
          {MORE_REPOS.map((item) => (
            <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

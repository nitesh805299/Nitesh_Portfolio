import React, { useState } from 'react';
import { BG_IMAGES, MORE_REPOS, PROJECTS } from '../data/portfolioData';

export default function Projects({ onOpenCase }) {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);

  return (
    <section className="block section-bg-wrap" id="projects">
      <img className="section-bg-img" src={BG_IMAGES.projects} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />

      <div className="container">
        <div className="accordion-header reveal">
          <span className="eyebrow">// Creative Works</span>
          <h2 className="sec-heading">Featured Projects</h2>
          <p className="sec-sub">
            Click any vertical strip to expand it — curated from my GitHub repositories with live demos and architecture highlights.
          </p>
        </div>

        <div className="accordion-deck reveal">
          {PROJECTS.map((proj) => {
            const isActive = proj.id === activeId;
            return (
              <article
                key={proj.id}
                className={`acc-card ${isActive ? 'active' : ''}`}
                onClick={(e) => {
                  if (e.target.closest('a') || e.target.closest('button')) return;
                  setActiveId(proj.id);
                }}
              >
                {proj.image ? (
                  <img className="acc-bg right-focus" src={proj.image} alt={proj.title} />
                ) : (
                  <div className={`custom-art ${proj.artClass}`}>
                    <div className="art-grid" />
                    <div className="art-mock-box">
                      {proj.mockLines.map((line, i) => (
                        <div
                          key={line}
                          style={{
                            color: i === 0 ? '#75b3f2' : i === 2 ? '#cea36f' : i === 3 ? '#94a3b8' : '#e2e8f0',
                            marginTop: i === 0 ? 0 : 6,
                          }}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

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
                    {proj.live ? (
                      <a className="acc-btn primary" href={proj.live} target="_blank" rel="noopener noreferrer">
                        Live Demo ↗
                      </a>
                    ) : (
                      <span className="acc-btn" style={{ opacity: 0.78, cursor: 'default' }}>
                        {proj.privateLabel}
                      </span>
                    )}
                    {proj.repo && (
                      <a className="acc-btn" href={proj.repo} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    )}
                    <button
                      className={`acc-btn ${proj.live ? '' : 'primary'}`}
                      type="button"
                      onClick={() => onOpenCase(proj)}
                    >
                      {proj.live ? 'Details' : 'Architecture Details'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="more-repos reveal">
          <span className="eyebrow" style={{ margin: '0 6px 0 0', fontSize: '0.7rem' }}>
            Also on Resume / GitHub:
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

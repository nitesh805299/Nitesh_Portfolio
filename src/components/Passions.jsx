import React, { useState } from 'react';
import { BG_IMAGES, PASSIONS } from '../data/portfolioData';

export default function Passions() {
  const [activeNum, setActiveNum] = useState('02'); // Medium Articles active by default

  return (
    <section className="block section-bg-wrap" id="interests">
      <img className="section-bg-img" src={BG_IMAGES.passions} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />

      <div className="container">
        <div className="accordion-header reveal">
          <span className="eyebrow">// 05 • My Passions</span>
          <h2 className="sec-heading">
            Beyond <span className="serif-it">The Code.</span>
          </h2>
          <p className="sec-sub">What keeps me curious, creative, and balanced away from the keyboard.</p>
        </div>

        <div className="accordion-deck reveal">
          {PASSIONS.map((item) => {
            const isActive = item.num === activeNum;
            return (
              <article
                key={item.num}
                className={`acc-card passion-card ${isActive ? 'active' : ''}`}
                onClick={() => setActiveNum(item.num)}
              >
                <img className="acc-bg right-focus" src={item.image} alt={item.title} />
                <div className="acc-overlay" />

                <div className="acc-vertical-label">
                  <span className="v-num">{item.num}</span>
                  <span className="v-title">{item.shortTitle}</span>
                </div>

                <div className="acc-content">
                  <span className="acc-tag-top">{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="acc-tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

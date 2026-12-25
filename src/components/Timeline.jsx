import React from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { TIMELINE_ITEMS } from '../data/stackData';

export default function Timeline() {
  return (
    <section className="block section-bg-wrap" id="journey">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow gold-shine-text">// 03 • Education &amp; Experience</span>
          <h2 className="sec-heading">
            My <span className="serif-it gold-shine-text">journey.</span>
          </h2>
          <p className="sec-sub">
            From foundational CSE coursework to AWS Cloud Club engineering, certifications, and production systems.
          </p>
        </div>

        {/* Big-Year Vertical Timeline */}
        <div className="timeline-wrap reveal">
          <div className="timeline-spine" />
          {TIMELINE_ITEMS.map((item) => (
            <div className={`timeline-row ${item.side}`} key={item.year + item.title}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-node" />
              <div className="liquid-glass corner-brackets timeline-card">
                <span className="cb cb-tl" />
                <span className="cb cb-br" />
                <span className="tl-badge">{item.badge}</span>
                <h4>{item.title}</h4>
                <div className="tl-org">{item.org}</div>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial "Always learning." Certifications list */}
        <div className="certs-editorial reveal">
          <div className="certs-left">
            <span className="eyebrow gold-shine-text">// Certifications</span>
            <h3 className="certs-heading">
              Always <span className="serif-it gold-shine-text">learning.</span>
            </h3>
            <p>Verified trainings and practical job simulations completed alongside my degree.</p>
          </div>

          <div className="certs-list">
            {CERTIFICATIONS.map((c, idx) => (
              <div className="cert-row" key={c.title}>
                <span className="cert-idx">{String(idx + 1).padStart(2, '0')}</span>
                <div className="cert-info">
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
                <span className="cert-date">
                  <Award size={13} />
                  {c.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

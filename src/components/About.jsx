import React from 'react';
import { Code2, Cpu, Palette, Quote, Server } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { PILLARS, PROFILE, STATS } from '../data/portfolioData';

const PILLAR_ICONS = {
  code: Code2,
  server: Server,
  palette: Palette,
  cpu: Cpu,
};

export default function About() {
  return (
    <section className="block section-bg-wrap" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Pure crisp portrait — ZERO circles, ZERO shadows, ZERO haze */}
          <div className="about-visual reveal">
            <img className="about-portrait" src={portrait} alt={`${PROFILE.fullName} portrait`} />
          </div>

          <div className="reveal">
            <span className="eyebrow">// 01 • About</span>
            <h2 className="about-big-title">
              ABOUT <span className="serif-it accent-word">me.</span>
            </h2>

            <p className="about-bio liquid-glass">
              I’m <strong>{PROFILE.fullName}</strong>, a <strong>B.Tech Computer Science &amp; Engineering</strong> student at <strong>{PROFILE.college} ({PROFILE.graduation})</strong>. I work across the entire product lifecycle as a <strong>Full Stack Developer</strong>, <strong>Backend Developer</strong>, <strong>System Designer</strong>, and <strong>UI/UX Design Developer</strong> — turning ideas into scalable, cloud-ready, and visually refined applications. On campus, I serve as a <strong>Full Stack Developer &amp; Trainee at AWS Cloud Club, AKGEC</strong>.
            </p>

            <div className="pillar-grid">
              {PILLARS.map((p) => {
                const Icon = PILLAR_ICONS[p.iconKey] || Code2;
                return (
                  <div className="liquid-glass corner-brackets pillar-card" key={p.title}>
                    <span className="cb cb-tl" />
                    <span className="cb cb-br" />
                    <div className="pillar-icon">
                      <Icon size={18} strokeWidth={2.1} />
                    </div>
                    <div>
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="liquid-glass about-quote">
              <Quote size={20} className="quote-lucide" />
              <span>
                Turning ideas into scalable, cloud-ready, and visually refined software — built with clean architecture from database to pixel.
              </span>
            </div>

            <div className="stats-row">
              {STATS.map((s) => (
                <div className="stat-item" key={s.label}>
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

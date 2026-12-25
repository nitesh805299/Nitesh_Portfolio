import React from 'react';
import { Award, Code2, Cpu, GraduationCap, Palette, Quote, Server } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import {
  BG_IMAGES,
  CERTIFICATIONS,
  EXPERIENCE,
  PILLARS,
  PROFILE,
  STATS,
  TECH_STACK,
} from '../data/portfolioData';

const PILLAR_ICONS = {
  code: Code2,
  server: Server,
  palette: Palette,
  cpu: Cpu,
};

export default function About() {
  return (
    <section className="block section-bg-wrap" id="about">
      <img className="section-bg-img" src={BG_IMAGES.about} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />

      <div className="container">
        <div className="about-grid">
          <div className="about-visual reveal">
            {/* Soft borderless ambient halo — zero lines crossing the portrait */}
            <div className="about-ambient-glow" />
            <img className="about-portrait" src={portrait} alt={`${PROFILE.fullName} portrait`} />
          </div>

          <div className="reveal">
            <h2 className="about-big-title">
              ABOUT
              <span className="accent-word">ME.</span>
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

        {/* Education, Experience & Certifications */}
        <div className="credentials-grid reveal">
          <div className="liquid-glass corner-brackets cred-card">
            <span className="cb cb-tl" />
            <span className="cb cb-br" />
            <div className="cred-head">
              <h3 className="cred-title-row">
                <GraduationCap size={19} className="cred-icon" />
                Education &amp; Experience
              </h3>
              <span>// Profile</span>
            </div>
            {EXPERIENCE.map((item) => (
              <div className="cred-item" key={item.title}>
                <div className="cred-item-top">
                  <h4>{item.title}</h4>
                  <span className="date-pill">{item.date}</span>
                </div>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="liquid-glass corner-brackets cred-card">
            <span className="cb cb-tl" />
            <span className="cb cb-br" />
            <div className="cred-head">
              <h3 className="cred-title-row">
                <Award size={19} className="cred-icon" />
                Certifications &amp; Training
              </h3>
              <span>// Verified</span>
            </div>
            {CERTIFICATIONS.map((item) => (
              <div className="cred-item" key={item.title}>
                <div className="cred-item-top">
                  <h4>{item.title}</h4>
                  <span className="date-pill">{item.date}</span>
                </div>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="liquid-glass skills-ribbon reveal">
          <span className="eyebrow" style={{ margin: '0 8px 0 0', fontSize: '0.7rem' }}>
            Tech Stack //
          </span>
          {TECH_STACK.map((skill) => (
            <span className="chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

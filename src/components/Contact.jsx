import React, { useState } from 'react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: 'Internship / Hiring Opportunity',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    const payload = {
      ...formData,
      _subject: `[Portfolio] ${formData.purpose} — ${formData.name}`,
      _template: 'table',
      _captcha: 'false',
    };

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('Message sent successfully! Thank you for reaching out — I will get back to you soon.');
      setFormData({
        name: '',
        phone: '',
        email: '',
        purpose: 'Internship / Hiring Opportunity',
        message: '',
      });
    } catch {
      setStatus(`Unable to send right now. Please email directly at ${PROFILE.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="block section-bg-wrap" id="contact">
      <img className="section-bg-img" src={BG_IMAGES.contact} alt="" aria-hidden="true" />
      <div className="section-bg-veil" />
      <img className="contact-portrait-bg" src={portrait} alt="" aria-hidden="true" />

      <div className="container">
        <div className="reveal">
          <span className="eyebrow">// Let’s Connect</span>
          <h2 className="sec-heading">Contact With Me</h2>
          <p className="sec-sub">
            Open to internships, full-stack &amp; backend engineering roles, and meaningful collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="liquid-glass corner-brackets contact-panel reveal">
            <span className="cb cb-tl" />
            <span className="cb cb-br" />
            <h3>Reach Out Directly</h3>
            <p>Share your contact details and purpose via the form, or connect across my profiles below.</p>

            <a className="contact-meta-card" href={`mailto:${PROFILE.email}`}>
              <span className="c-icon">✉</span>
              <div>
                <small>Email</small>
                <strong>{PROFILE.email}</strong>
              </div>
            </a>
            <a className="contact-meta-card" href={PROFILE.phoneHref}>
              <span className="c-icon">☎</span>
              <div>
                <small>Phone</small>
                <strong>{PROFILE.phone}</strong>
              </div>
            </a>
            <div className="contact-meta-card">
              <span className="c-icon">⌖</span>
              <div>
                <small>Location</small>
                <strong>{PROFILE.location}</strong>
              </div>
            </div>

            <div className="social-grid">
              <a className="social-tile" href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="#0a66c2">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                LinkedIn
              </a>
              <a className="social-tile" href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="#ffa116">
                  <path d="M13.48 2.13a1.1 1.1 0 0 1 1.55.02 1.1 1.1 0 0 1-.02 1.55l-7.2 7.04a1.25 1.25 0 0 0 0 1.78l7.2 7.04a1.1 1.1 0 0 1 .02 1.55 1.1 1.1 0 0 1-1.55.02l-7.2-7.04a3.45 3.45 0 0 1 0-4.92l7.2-7.04Zm4.2 3.36a1.1 1.1 0 0 1 1.56 0 1.1 1.1 0 0 1 0 1.56l-5.05 5.05 5.05 5.05a1.1 1.1 0 0 1 0 1.56 1.1 1.1 0 0 1-1.56 0l-5.83-5.83a1.1 1.1 0 0 1 0-1.56l5.83-5.83Z" />
                </svg>
                LeetCode
              </a>
              <a className="social-tile" href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
                GitHub
              </a>
              <a className="social-tile" href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="#e4405f">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          <div className="liquid-glass corner-brackets contact-panel reveal">
            <span className="cb cb-tl" />
            <span className="cb cb-br" />
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-name">Full Name *</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Phone Number *</label>
                  <input
                    id="f-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-email">Email Address *</label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-purpose">Purpose of Contact *</label>
                  <select id="f-purpose" name="purpose" value={formData.purpose} onChange={handleChange} required>
                    <option value="Internship / Hiring Opportunity">Internship / Hiring Opportunity</option>
                    <option value="Project / Freelance Inquiry">Project / Freelance Inquiry</option>
                    <option value="AI / Hackathon Collaboration">AI / Hackathon Collaboration</option>
                    <option value="AWS Club / Campus Event">AWS Club / Campus Event</option>
                    <option value="Networking / General Inquiry">Networking / General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="f-desc">Description / Message *</label>
                <textarea
                  id="f-desc"
                  name="message"
                  rows="5"
                  placeholder="Tell me why you're reaching out, role or project details, and timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="pill-btn solid" disabled={sending} style={{ padding: '13px 28px' }}>
                {sending ? 'Sending...' : 'Send Message'}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                </svg>
              </button>

              {status && (
                <div className="form-status" role="status">
                  {status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

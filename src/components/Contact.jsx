import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: 'Internship / Hiring Opportunity',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      purpose: formData.purpose,
      message: formData.message.trim(),
      _subject: `[Portfolio] ${formData.purpose} — ${formData.name.trim()}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: formData.email.trim(),
    };

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false') {
        throw new Error(data.message || 'Request failed');
      }
      setStatus({
        type: 'success',
        text: 'Message sent successfully! It has been delivered to Nitesh’s email inbox.',
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        purpose: 'Internship / Hiring Opportunity',
        message: '',
      });
    } catch {
      const mailtoBody = `Name: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nPurpose: ${payload.purpose}\n\nMessage:\n${payload.message}`;
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(mailtoBody)}`;
      setStatus({
        type: 'error',
        text: `Could not send automatically right now. Please click here to email directly: `,
        mailto,
      });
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
              <span className="c-icon">
                <Mail size={18} strokeWidth={2} />
              </span>
              <div>
                <small>Email</small>
                <strong>{PROFILE.email}</strong>
              </div>
            </a>
            <a className="contact-meta-card" href={PROFILE.phoneHref}>
              <span className="c-icon">
                <Phone size={18} strokeWidth={2} />
              </span>
              <div>
                <small>Phone</small>
                <strong>{PROFILE.phone}</strong>
              </div>
            </a>
            <div className="contact-meta-card">
              <span className="c-icon">
                <MapPin size={18} strokeWidth={2} />
              </span>
              <div>
                <small>Location</small>
                <strong>{PROFILE.location}</strong>
              </div>
            </div>

            <div className="contact-social-wrap">
              <SocialIcons variant="tiles" />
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
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
                <Send size={15} strokeWidth={2.2} />
              </button>

              {status.text && (
                <div className={`form-status ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={16} style={{ flexShrink: 0 }} />}
                  <span>
                    {status.text}
                    {status.mailto && (
                      <a href={status.mailto} style={{ textDecoration: 'underline', fontWeight: 600 }}>
                        {PROFILE.email}
                      </a>
                    )}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

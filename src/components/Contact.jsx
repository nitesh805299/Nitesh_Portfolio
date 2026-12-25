import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';
import portrait from '../assets/nitesh-cutout.png';
import { BG_IMAGES, PROFILE } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

const ALLOWED_PURPOSES = [
  'Internship / Hiring Opportunity',
  'Project / Freelance Inquiry',
  'AI / Hackathon Collaboration',
  'AWS Club / Campus Event',
  'Networking / General Inquiry',
];

const COOLDOWN_MS = 30_000;
const COOLDOWN_KEY = 'nitesh-contact-last-sent';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: ALLOWED_PURPOSES[0],
    message: '',
    _honey: '', // invisible honeypot trap for spam bots
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    // 1. Silent honeypot drop for bots
    if (formData._honey.trim() !== '') {
      setStatus({
        type: 'success',
        text: 'Message sent successfully! Thank you for reaching out.',
      });
      return;
    }

    // 2. Client-side anti-spam cooldown (30s)
    try {
      const lastSent = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      const remaining = Math.ceil((COOLDOWN_MS - (Date.now() - lastSent)) / 1000);
      if (remaining > 0) {
        setStatus({
          type: 'error',
          text: `Please wait ${remaining} seconds before sending another message.`,
        });
        return;
      }
    } catch {
      // ignore storage errors
    }

    // 3. Strict input validation & sanitization
    const name = formData.name.trim().slice(0, 80);
    const phone = formData.phone.trim().slice(0, 20);
    const email = formData.email.trim().slice(0, 120);
    const message = formData.message.trim().slice(0, 2000);
    const purpose = ALLOWED_PURPOSES.includes(formData.purpose)
      ? formData.purpose
      : ALLOWED_PURPOSES[0];

    if (name.length < 2) {
      setStatus({ type: 'error', text: 'Please enter a valid full name (at least 2 characters).' });
      return;
    }
    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      setStatus({ type: 'error', text: 'Please enter a valid phone number.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 5) {
      setStatus({ type: 'error', text: 'Please write a short message (at least 5 characters).' });
      return;
    }

    setSending(true);

    const payload = {
      name,
      phone,
      email,
      purpose,
      message,
      _honey: '',
      _subject: `[Portfolio] ${purpose} — ${name}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: email,
    };

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        const msg = data.message || `Server returned status ${res.status}`;
        if (/activat/i.test(msg)) {
          setStatus({
            type: 'error',
            text: `One-time setup needed: FormSubmit sent an activation email to ${PROFILE.email}. Open your inbox or spam folder and click "Activate Form", then submit again!`,
          });
          return;
        }
        throw new Error(msg);
      }

      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }

      setStatus({
        type: 'success',
        text: 'Message sent successfully! It has been delivered securely to Nitesh’s email inbox.',
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        purpose: ALLOWED_PURPOSES[0],
        message: '',
        _honey: '',
      });
    } catch (err) {
      const mailtoBody = `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nPurpose: ${purpose}\n\nMessage:\n${message}`;
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(mailtoBody)}`;
      const reason = err?.message ? ` (${err.message})` : '';
      setStatus({
        type: 'error',
        text: `Could not send automatically right now${reason}. You can also email directly: `,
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
          <span className="eyebrow">// 06 • Let’s Connect</span>
          <h2 className="sec-heading">
            Let’s <span className="serif-it">connect.</span>
          </h2>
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
            <div className="form-header">
              <h3>Send a Message</h3>
              <p>Fill out your details below and it lands directly in my inbox.</p>
            </div>
            <form onSubmit={handleSubmit} noValidate={false}>
              {/* Invisible honeypot anti-bot field */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="f-honey">Leave this field empty</label>
                <input
                  id="f-honey"
                  name="_honey"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData._honey}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-name">Full Name *</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    maxLength={80}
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
                    maxLength={20}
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
                    maxLength={120}
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-purpose">Purpose of Contact *</label>
                  <select id="f-purpose" name="purpose" value={formData.purpose} onChange={handleChange} required>
                    {ALLOWED_PURPOSES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="f-desc">Description / Message *</label>
                <textarea
                  id="f-desc"
                  name="message"
                  rows="5"
                  maxLength={2000}
                  placeholder="Tell me why you're reaching out, role or project details, and timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <button type="submit" className="pill-btn solid" disabled={sending} style={{ padding: '13px 28px' }}>
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                  <Send size={15} strokeWidth={2.2} />
                </button>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.73rem', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                  <ShieldCheck size={14} /> HTTPS &amp; Spam Protected
                </span>
              </div>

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

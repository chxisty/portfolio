import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const emailAddress = 'christymarryageorge@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section container">
      <span className="section-label">Connect</span>
      <h2 className="section-title">Let's Work Together</h2>

      <div className="contact-grid">
        {/* Contact Info Column */}
        <div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            Open to internship opportunities, research collaborations, and technical discussions around AI, ML, and software engineering. Feel free to reach out anytime!
          </p>

          <div className="contact-info-list">
            <div className="glass-card contact-info-item">
              <div className="contact-icon">
                <Mail size={22} />
              </div>
              <div className="contact-details">
                <span>Email</span>
                <strong>{emailAddress}</strong>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=christymarryageorge@gmail.com"
                  target="_blank"
                  rel="noreferrer"
                  className="copy-btn"
                  style={{ textDecoration: 'none', color: 'var(--text-main)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  title="Compose Email in Gmail"
                >
                  <Mail size={13} /> Email
                </a>
                <button
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy Email Address"
                >
                  {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copied ? ' Copied' : ' Copy'}
                </button>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon">
                <MapPin size={22} />
              </div>
              <div className="contact-details">
                <span>Location</span>
                <strong>Haripad, Alappuzha, Kerala, India</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <a
              href="https://www.linkedin.com/in/christy-marrya-george/"
              target="_blank"
              rel="noreferrer"
              className="shimmer-btn shimmer-btn-secondary"
            >
              <FaLinkedin size={18} /> LinkedIn
            </a>
            <a
              href="https://github.com/chxisty"
              target="_blank"
              rel="noreferrer"
              className="shimmer-btn shimmer-btn-secondary"
            >
              <FaGithub size={18} /> GitHub
            </a>
          </div>
        </div>

        {/* Form Column */}
        <div className="glass-card contact-form-card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '1.5rem' }}>
            Send a Message
          </h3>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '1rem', color: '#10b981' }}>
                <Check size={32} />
              </div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Sent!</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                Thank you for reaching out. Christy will get back to you shortly!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button type="submit" className="shimmer-btn" style={{ width: '100%', justifyContent: 'center' }}>
                <Send size={18} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

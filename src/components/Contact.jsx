import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { RESUME_PATH } from '../utils/resume';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const emailAddress = 'christymarryageorge@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/christymarryageorge@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${encodeURIComponent(
            'Portfolio Message from ' + formData.name
          )}&body=${encodeURIComponent(
            formData.message + '\n\nSender Email: ' + formData.email
          )}`,
          '_blank',
          'noopener,noreferrer'
        );
        setSubmitted(true);
      }
    } catch {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${encodeURIComponent(
          'Portfolio Message from ' + formData.name
        )}&body=${encodeURIComponent(
          formData.message + '\n\nSender Email: ' + formData.email
        )}`,
        '_blank',
        'noopener,noreferrer'
      );
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="section container"
      aria-labelledby="contact-heading"
    >
      <span className="section-label">Connect</span>
      <h2 id="contact-heading" className="section-title">
        Let&apos;s Work Together
      </h2>

      <div className="contact-grid">
        {/* Contact Info Column */}
        <div>
          <p className="contact-intro">
            Open to opportunities in Generative AI engineering, Agentic AI development, AI application engineering, and software development. Feel free to reach out for roles, collaborations, or technical discussions.
          </p>

          <div className="contact-info-list">
            <div className="glass-card contact-info-item">
              <div className="contact-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div className="contact-details">
                <span>Email</span>
                <strong>{emailAddress}</strong>
              </div>
              <div className="contact-item-actions">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn"
                  title="Compose Email in Gmail"
                >
                  <Mail size={13} aria-hidden="true" /> Email
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy Email Address"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <Check size={14} className="icon-success" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="glass-card contact-info-item">
              <div className="contact-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div className="contact-details">
                <span>Location</span>
                <strong>Haripad, Alappuzha, Kerala, India</strong>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/christy-marrya-george/"
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn shimmer-btn-secondary"
            >
              <FaLinkedin size={17} aria-hidden="true" /> LinkedIn
            </a>
            <a
              href="https://github.com/chxisty"
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn shimmer-btn-secondary"
            >
              <FaGithub size={17} aria-hidden="true" /> GitHub
            </a>
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn shimmer-btn-outline"
              aria-label="View Resume PDF in a new tab"
            >
              <ExternalLink size={16} aria-hidden="true" /> View Resume
            </a>
          </div>
        </div>

        {/* Form Column */}
        <div className="glass-card contact-form-card">
          <h3 className="contact-form-title">Send a Message</h3>

          {submitted ? (
            <div className="contact-success" role="status" aria-live="polite">
              <div className="contact-success-icon" aria-hidden="true">
                <Check size={30} />
              </div>
              <h4>Message Sent!</h4>
              <p>Thank you for reaching out. Christy will get back to you shortly.</p>
              <button
                type="button"
                className="copy-btn contact-reset-btn"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell me about your role, project, or opportunity..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="shimmer-btn contact-submit-btn"
              >
                <Send size={17} aria-hidden="true" />
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

import React, { useState } from 'react';
import {
  Award,
  Calendar,
  Clock,
  BadgeCheck,
  Copy,
  Check,
  Layers,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { FELLOWSHIP_INFO } from '../data/fellowship';

const Fellowship = () => {
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyCertificateId = async () => {
    try {
      await navigator.clipboard.writeText(FELLOWSHIP_INFO.certificateId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section
      id="fellowship"
      className="section container"
      aria-labelledby="fellowship-heading"
    >
      <span className="section-label">Fellowship</span>
      <h2 id="fellowship-heading" className="section-title">
        GenAI Nexus Fellowship
      </h2>

      <article className="glass-card fellowship-card">
        <div className="fellowship-header">
          <div>
            <div className="fellowship-badge-row">
              <span className="fellowship-highlight-badge">
                <Award size={14} aria-hidden="true" />
                {FELLOWSHIP_INFO.badge}
              </span>
            </div>

            <h3 className="fellowship-title">
              {FELLOWSHIP_INFO.title}
              <span className="fellowship-org"> — {FELLOWSHIP_INFO.organization}</span>
            </h3>
          </div>

          <button
            type="button"
            onClick={handleCopyCertificateId}
            className="certificate-id-box"
            title="Copy Certificate ID"
            aria-label={`Certificate ID ${FELLOWSHIP_INFO.certificateId}. Click to copy.`}
          >
            <span className="certificate-label">
              <BadgeCheck size={14} aria-hidden="true" />
              Certificate ID
            </span>
            <span className="certificate-value">
              {FELLOWSHIP_INFO.certificateId}
              {copiedId ? (
                <Check size={14} className="icon-success" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
            </span>
          </button>
        </div>

        <div className="fellowship-meta-grid">
          <div className="fellowship-meta-item">
            <Calendar size={17} aria-hidden="true" />
            <div>
              <span>Timeline</span>
              <strong>{FELLOWSHIP_INFO.period}</strong>
            </div>
          </div>

          <div className="fellowship-meta-item">
            <Clock size={17} aria-hidden="true" />
            <div>
              <span>Programme</span>
              <strong>{FELLOWSHIP_INFO.duration}</strong>
            </div>
          </div>
        </div>

        <p className="fellowship-description">{FELLOWSHIP_INFO.description}</p>

        <div className="fellowship-bottom-grid">
          <div className="fellowship-subpanel">
            <h4 className="fellowship-subheading">
              <Layers size={14} aria-hidden="true" />
              Key Focus Areas
            </h4>
            <div className="fellowship-tags">
              {FELLOWSHIP_INFO.focusAreas.map((area) => (
                <span key={area} className="pill-tag">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="fellowship-subpanel">
            <h4 className="fellowship-subheading">
              <Briefcase size={14} aria-hidden="true" />
              Practical Work
            </h4>
            <ul className="fellowship-project-list">
              {FELLOWSHIP_INFO.practicalWork.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="fellowship-project-link">
                    <div className="fellowship-project-copy">
                      <span className="fellowship-project-name">{item.name}</span>
                      <span className="fellowship-project-summary">{item.summary}</span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="fellowship-project-arrow"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Fellowship;

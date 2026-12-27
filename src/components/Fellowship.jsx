import React, { useState } from 'react';
import {
  Award,
  Calendar,
  Clock,
  BadgeCheck,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Layers,
  FolderGit2,
} from 'lucide-react';
import {
  FELLOWSHIP_INFO,
  JOURNEY_MODULES,
  JOURNEY_STATUS_META,
} from '../data/fellowship';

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
                <Award size={15} aria-hidden="true" />
                {FELLOWSHIP_INFO.badge}
              </span>
              <span className="pill-tag fellowship-gcc-pill">
                GCC Talent Track
              </span>
            </div>

            <h3 className="fellowship-title">
              {FELLOWSHIP_INFO.title}
              <span className="fellowship-org"> — {FELLOWSHIP_INFO.organization}</span>
            </h3>
            <p className="fellowship-cohort-note">{FELLOWSHIP_INFO.cohortNote}</p>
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
              <span>Programme Format</span>
              <strong>{FELLOWSHIP_INFO.duration}</strong>
            </div>
          </div>

          <div className="fellowship-meta-item">
            <MapPin size={17} aria-hidden="true" />
            <div>
              <span>Immersion</span>
              <strong>{FELLOWSHIP_INFO.immersion}</strong>
            </div>
          </div>

          <div className="fellowship-meta-item">
            <Award size={17} aria-hidden="true" />
            <div>
              <span>Selection</span>
              <strong>1 of 100 Fellows Nationwide</strong>
            </div>
          </div>
        </div>

        <p className="fellowship-description">{FELLOWSHIP_INFO.description}</p>

        {/* Honest 7-Module Progress Track */}
        <div className="fellowship-progress-panel">
          <div className="fellowship-progress-header">
            <span className="fellowship-subheading">Curriculum Progress</span>
            <a href="#journey" className="fellowship-jump-link">
              View full 7-module breakdown
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div
            className="fellowship-track"
            role="list"
            aria-label="Fellowship module status overview"
          >
            {JOURNEY_MODULES.map((mod) => {
              const statusMeta = JOURNEY_STATUS_META[mod.status];
              return (
                <a
                  key={mod.id}
                  href={`#journey-${mod.id}`}
                  role="listitem"
                  className={`track-step ${statusMeta.className}`}
                  title={`Module ${mod.number}: ${mod.title} (${statusMeta.label})`}
                >
                  <span className="track-bar" aria-hidden="true" />
                  <span className="track-num">M{mod.number}</span>
                  <span className="track-state">{statusMeta.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="fellowship-bottom-grid">
          <div className="fellowship-subpanel">
            <h4 className="fellowship-subheading">
              <Layers size={15} aria-hidden="true" />
              Technical Focus Areas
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
              <FolderGit2 size={15} aria-hidden="true" />
              Practical Projects &amp; Evaluations
            </h4>
            <ul className="fellowship-project-list">
              {FELLOWSHIP_INFO.practicalProjects.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="fellowship-project-link">
                    <span className="fellowship-project-name">{item.name}</span>
                    <span className="fellowship-project-tag">{item.tag}</span>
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

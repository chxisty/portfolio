import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Sparkles, Download, Award, ShieldAlert, GraduationCap, Cpu, Workflow, Layers, Code2 } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { RESUME_PATH, RESUME_FILENAME, handleResumeDownload } from '../utils/resume';

const Hero = ({ onResumeMissing }) => {
  return (
    <section id="top" className="hero container" aria-label="Introduction">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="status-dot" aria-hidden="true"></span>
          <span>GenAI Nexus Fellow · Cohort 2026</span>
        </div>

        <h1 className="hero-title">
          Christy
          <br />
          <span className="gradient-text">Marrya George</span>
        </h1>

        <div className="hero-tags" aria-label="Professional roles">
          <span className="pill-tag">
            <Sparkles size={14} aria-hidden="true" /> Generative AI Engineer
          </span>
          <span className="pill-tag">
            <Workflow size={14} aria-hidden="true" /> Agentic AI Developer
          </span>
          <span className="pill-tag">
            <Cpu size={14} aria-hidden="true" /> AI/ML Enthusiast
          </span>
          <span className="pill-tag">
            <Code2 size={14} aria-hidden="true" /> Full-Stack Developer
          </span>
        </div>

        <p className="hero-subtitle">
          B.Tech Computer Science &amp; Engineering (Artificial Intelligence) student building practical{' '}
          <strong>LLM applications, hybrid RAG pipelines, Text-to-SQL systems</strong>, and{' '}
          <strong>agentic workflows</strong> with evaluation, tracing, and production-oriented AI engineering fundamentals.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="shimmer-btn">
            <Layers size={17} aria-hidden="true" />
            Explore Projects
          </a>
          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            onClick={(e) => handleResumeDownload(e, onResumeMissing)}
            className="shimmer-btn shimmer-btn-outline"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume
          </a>
        </div>

        <div className="hero-socials" aria-label="Social links">
          <a
            href="https://www.linkedin.com/in/christy-marrya-george/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link-btn"
          >
            <FaLinkedin size={16} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/chxisty"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link-btn"
          >
            <FaGithub size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=christymarryageorge@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link-btn"
            title="Compose Email in Gmail"
          >
            <FaEnvelope size={16} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="floating-badge badge-top">
          <div className="badge-icon">
            <Award size={19} aria-hidden="true" />
          </div>
          <div className="badge-text">
            <span>Leadership</span>
            <strong>IEEE SB PRC Secretary</strong>
          </div>
        </div>

        <div className="floating-badge badge-bottom">
          <div className="badge-icon">
            <ShieldAlert size={19} aria-hidden="true" />
          </div>
          <div className="badge-text">
            <span>Internship</span>
            <strong>IIIT Kottayam · Security</strong>
          </div>
        </div>

        <div className="hero-avatar-frame">
          <div className="hero-image-wrapper">
            <img
              src={profileImg}
              alt="Portrait of Christy Marrya George, Generative AI Engineer and Developer"
            />
          </div>
        </div>

        <div className="floating-badge badge-fellowship">
          <div className="badge-icon badge-icon-fellowship">
            <GraduationCap size={19} aria-hidden="true" />
          </div>
          <div className="badge-text">
            <span>Fellowship</span>
            <strong>GenAI Nexus Fellow · Cohort 2026</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

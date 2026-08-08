import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Sparkles, Award, ShieldAlert } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="status-dot"></span>
          <span>Available for AI & Software Opportunities</span>
        </div>

        <h1 className="hero-title">
          Christy<br />
          <span className="gradient-text">Marrya George</span>
        </h1>

        <div className="hero-tags">
          <span className="pill-tag">🤖 AI / ML Enthusiast</span>
          <span className="pill-tag">⚡ AI Engineer Aspirant</span>
          <span className="pill-tag">🚀 Full-Stack Developer</span>
        </div>

        <p className="hero-subtitle">
          Computer Science Engineering student specializing in <strong>Machine Learning</strong>, <strong>Computer Vision</strong>, and <strong>Automated Multi-Agent AI Systems</strong>. Passionate about building high-impact intelligence platforms using FastAPI, LLMs, RAG, and Cybersecurity fundamentals.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="shimmer-btn">
            <Sparkles size={18} />
            Explore Projects
          </a>
          <a
            href="https://www.linkedin.com/in/christy-marrya-george/"
            target="_blank"
            rel="noreferrer"
            className="shimmer-btn shimmer-btn-secondary"
          >
            <FaLinkedin size={17} /> LinkedIn
          </a>
          <a
            href="https://github.com/chxisty"
            target="_blank"
            rel="noreferrer"
            className="shimmer-btn shimmer-btn-secondary"
          >
            <FaGithub size={17} /> GitHub
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=christymarryageorge@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="shimmer-btn shimmer-btn-secondary"
            title="Compose Email in Gmail"
          >
            <FaEnvelope size={17} /> Email
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        {/* Floating status badges */}
        <div className="floating-badge badge-top">
          <div className="badge-icon">
            <Award size={20} />
          </div>
          <div className="badge-text">
            <span>Leadership</span>
            <strong>IEEE SB PRC Secretary</strong>
          </div>
        </div>

        <div className="floating-badge badge-bottom">
          <div className="badge-icon">
            <ShieldAlert size={20} />
          </div>
          <div className="badge-text">
            <span>Research & Security</span>
            <strong>IIIT Kottayam Intern</strong>
          </div>
        </div>

        <div className="hero-avatar-frame">
          <div className="hero-image-wrapper">
            <img src={profileImg} alt="Christy Marrya George" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

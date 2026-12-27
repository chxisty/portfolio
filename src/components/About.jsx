import React from 'react';
import { Award, Layers, UserCheck, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section container" aria-labelledby="about-heading">
      <span className="section-label">About Me</span>
      <h2 id="about-heading" className="section-title">
        Engineering Practical AI Systems
      </h2>

      <div className="split-section">
        <div className="text-content">
          <p>
            I am <strong>Christy Marrya George</strong>, a final-year B.Tech student in{' '}
            <strong>Computer Science and Engineering — Artificial Intelligence</strong> at Providence College of Engineering, Chengannur, Kerala (expected graduation 2027).
          </p>
          <p>
            My career objective is to secure an opportunity in{' '}
            <strong>Generative AI engineering, AI application development, or software engineering</strong> where I can apply my practical experience in LLMs, RAG, agentic workflows, evaluation, and production-oriented AI systems.
          </p>
          <p>
            Alongside technical engineering, I am a{' '}
            <strong>GenAI Nexus Fellow (Cohort 2026)</strong>,{' '}
            <strong>Secretary of IEEE Student Branch PRC</strong>, and former{' '}
            <strong>Technical Lead at µLearn PRC</strong>—driving collaborative learning, technical events, and peer engineering culture.
          </p>
        </div>

        <div className="card-list">
          <div className="glass-card role-card">
            <div className="role-icon">
              <Award size={22} aria-hidden="true" />
            </div>
            <div className="role-info">
              <h4>GenAI Nexus Fellow — CareerTiQ</h4>
              <p>1 of 100 Selected Nationwide &middot; Sep 2026 – Jan 2027</p>
            </div>
          </div>

          <div className="glass-card role-card">
            <div className="role-icon">
              <Layers size={22} aria-hidden="true" />
            </div>
            <div className="role-info">
              <h4>Secretary, IEEE Student Branch PRC</h4>
              <p>Student Branch Leadership &middot; Feb 2026 – Present</p>
            </div>
          </div>

          <div className="glass-card role-card">
            <div className="role-icon">
              <UserCheck size={22} aria-hidden="true" />
            </div>
            <div className="role-info">
              <h4>Former Technical Lead, µLearn PRC</h4>
              <p>College Chapter Lead &middot; Mar 2025 – Mar 2026</p>
            </div>
          </div>

          <div className="glass-card role-card">
            <div className="role-icon">
              <GraduationCap size={22} aria-hidden="true" />
            </div>
            <div className="role-info">
              <h4>B.Tech in CSE (Artificial Intelligence)</h4>
              <p>Providence College of Engineering, Chengannur &middot; 2023 – 2027</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { Layers, UserCheck, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section container">
      <span className="section-label">About Me</span>
      <h2 className="section-title">Driven by Intelligence & Leadership</h2>

      <div className="split-section">
        <div className="text-content">
          <p>
            I am a <strong>Computer Science and Engineering (AI) student</strong> at Providence College of Engineering, passionate about solving real-world challenges with cutting-edge artificial intelligence.
          </p>
          <p>
            My core focus lies in <strong>Machine Learning, Natural Language Processing, Computer Vision, and Full Stack AI Architecture</strong>. From multi-agent internship engines to industrial predictive maintenance systems, I craft scalable applications that merge software engineering with intelligence.
          </p>
          <p>
            Beyond technical development, I actively drive peer education and technical events as the <strong>Secretary of IEEE Student Branch PRC</strong> and former <strong>Technical Lead at µLearn PRC</strong>.
          </p>
        </div>

        <div className="card-list">
          <div className="glass-card role-card">
            <div className="role-icon">
              <Layers size={24} />
            </div>
            <div className="role-info">
              <h4>Secretary, IEEE Student Branch PRC</h4>
              <p>Student Branch Leadership &middot; Feb 2026 - Present</p>
            </div>
          </div>

          <div className="glass-card role-card">
            <div className="role-icon">
              <UserCheck size={24} />
            </div>
            <div className="role-info">
              <h4>Technical Lead, µLearn PRC</h4>
              <p>College Chapter Lead &middot; Mar 2025 - Mar 2026</p>
            </div>
          </div>

          <div className="glass-card role-card">
            <div className="role-icon">
              <GraduationCap size={24} />
            </div>
            <div className="role-info">
              <h4>B.Tech in CSE (Artificial Intelligence)</h4>
              <p>Providence College of Engineering &middot; 2023 - 2027</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

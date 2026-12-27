import React from 'react';
import { GraduationCap } from 'lucide-react';

const EDUCATION_LIST = [
  {
    institution: 'Providence College of Engineering, Chengannur, Kerala',
    degree: 'B.Tech Computer Science and Engineering — Artificial Intelligence',
    period: 'Expected Graduation: 2027 (2023 – 2027)',
    highlights:
      'Focused on Generative AI, Machine Learning, Computer Vision, Deep Learning, and Software Engineering.',
  },
  {
    institution: 'APJ Abdul Kalam Technological University (KTU)',
    degree: 'Bachelor of Technology — Computer Science and Engineering (AI)',
    period: '2023 – 2027',
    highlights:
      'Affiliating university curriculum covering Data Structures, Algorithms, Database Management Systems, Operating Systems, and AI foundations.',
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="section container"
      aria-labelledby="education-heading"
    >
      <span className="section-label">Academics</span>
      <h2 id="education-heading" className="section-title">
        Education
      </h2>

      <div className="timeline">
        {EDUCATION_LIST.map((edu) => (
          <div key={edu.institution} className="timeline-item">
            <div className="timeline-dot" aria-hidden="true"></div>
            <article className="glass-card timeline-card">
              <div className="timeline-header">
                <div className="timeline-title-group">
                  <span className="skill-icon-box" aria-hidden="true">
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <h3 className="timeline-title">{edu.institution}</h3>
                    <p className="timeline-subtitle">{edu.degree}</p>
                  </div>
                </div>
                <div className="timeline-meta">
                  <span className="pill-tag">Education</span>
                  <span className="timeline-period">{edu.period}</span>
                </div>
              </div>
              <p className="timeline-desc">{edu.highlights}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
